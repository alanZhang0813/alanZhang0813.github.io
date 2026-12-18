"use client";

import { useEffect, useRef, useState } from "react";
import { Breadcrumb } from "./Breadcrumb";
import { PixelIcon } from "./PixelIcon";
import styles from "./FloatingWindow.module.css";

export type OpenWindow = {
  id: number;
  title: string;
  href: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  maximized: boolean;
};

const CLOSE_ICON = [
  "#.....#",
  ".#...#.",
  "..#.#..",
  "...#...",
  "..#.#..",
  ".#...#.",
  "#.....#",
];

const MAXIMIZE_ICON = [
  "#######",
  "#######",
  "#.....#",
  "#.....#",
  "#.....#",
  "#.....#",
  "#######",
];

// Two overlapping squares: shown while maximized, meaning "restore".
const RESTORE_ICON = [
  "..#####",
  "..#...#",
  "#######",
  "#....##",
  "#....##",
  "#....#.",
  "######.",
];

const TITLE_BAR_HEIGHT = 40;
const MIN_VISIBLE = 100; // always keep this much of the title bar on screen
const MIN_WIDTH = 240;
const MIN_HEIGHT = 160;

// Keeps a dragged window reachable: given where the drag wants to put the
// window, return where it should actually go.
function clampPosition(
  x: number,
  y: number,
  width: number,
): { x: number; y: number } {
  return {
    x: Math.max(
      MIN_VISIBLE - width,
      Math.min(x, window.innerWidth - MIN_VISIBLE),
    ),
    y: Math.max(0, Math.min(y, window.innerHeight - TITLE_BAR_HEIGHT)),
  };
}

export const FloatingWindow = ({
  window: win,
  onClose,
  onFocus,
  onMove,
  onResize,
  onToggleMaximize,
}: {
  window: OpenWindow;
  onClose: () => void;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (width: number, height: number) => void;
  onToggleMaximize: () => void;
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // The path the iframe is currently showing; it reports changes to us.
  const [path, setPath] = useState(win.href);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.source !== iframeRef.current?.contentWindow) return;
      if (e.data?.type === "embed-pathname") setPath(e.data.pathname);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Where inside the window the pointer grabbed it; null when not dragging.
  const grab = useRef<{ dx: number; dy: number } | null>(null);
  // Pointer and window size when a resize began; null when not resizing.
  const resizeStart = useRef<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);

  return (
    <div
      className={
        win.maximized ? `${styles.window} ${styles.maximized}` : styles.window
      }
      style={
        win.maximized
          ? // Pin to all four edges; x, y, w, h stay saved for "restore".
            { left: 0, top: 0, right: 0, bottom: 0, zIndex: 100 + win.z }
          : {
              left: win.x,
              top: win.y,
              width: win.w,
              height: win.h,
              zIndex: 100 + win.z,
            }
      }
      onMouseDown={onFocus}
    >
      <div
        className={styles.titleBar}
        onPointerDown={(e) => {
          if (win.maximized) return;
          if ((e.target as Element).closest("button, a")) return;
          // Capture keeps move events coming to the title bar even when the
          // pointer passes over the iframe, which would otherwise swallow them.
          e.currentTarget.setPointerCapture(e.pointerId);
          grab.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
        }}
        onPointerMove={(e) => {
          if (!grab.current) return;
          const { x, y } = clampPosition(
            e.clientX - grab.current.dx,
            e.clientY - grab.current.dy,
            win.w,
          );
          onMove(x, y);
        }}
        onPointerUp={() => {
          grab.current = null;
        }}
        onDoubleClick={(e) => {
          if ((e.target as Element).closest("button, a")) return;
          onToggleMaximize();
        }}
      >
        <div className={styles.title}>
          <Breadcrumb
            pathname={path}
            onNavigate={(href) =>
              iframeRef.current?.contentWindow?.location.assign(href)
            }
          />
        </div>
        <div className={styles.controls}>
          <button
            className={styles.maximize}
            aria-label={win.maximized ? "Restore window" : "Maximize window"}
            title={win.maximized ? "Restore" : "Maximize"}
            onClick={onToggleMaximize}
          >
            <PixelIcon
              rows={win.maximized ? RESTORE_ICON : MAXIMIZE_ICON}
              size={10}
            />
          </button>
          <button
            className={styles.close}
            aria-label={`Close ${win.title}`}
            title="Close"
            onClick={onClose}
          >
            <PixelIcon rows={CLOSE_ICON} size={10} />
          </button>
        </div>
      </div>
      <iframe
        ref={iframeRef}
        className={styles.frame}
        title={win.title}
        src={win.href}
        onLoad={(e) => {
          // Clicks inside an iframe never reach this page, so listen inside it.
          try {
            e.currentTarget.contentWindow?.addEventListener(
              "pointerdown",
              onFocus,
            );
          } catch {
            // Cross-origin page: the browser won't let us listen inside it.
          }
        }}
      />
      <div
        className={styles.resizeHandle}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          resizeStart.current = {
            x: e.clientX,
            y: e.clientY,
            w: win.w,
            h: win.h,
          };
        }}
        onPointerMove={(e) => {
          const start = resizeStart.current;
          if (!start) return;
          onResize(
            Math.max(MIN_WIDTH, start.w + e.clientX - start.x),
            Math.max(MIN_HEIGHT, start.h + e.clientY - start.y),
          );
        }}
        onPointerUp={() => {
          resizeStart.current = null;
        }}
      />
    </div>
  );
};
