"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FloatingWindow, type OpenWindow } from "./FloatingWindow";

type WindowManagerValue = {
  openWindow: (title: string, href: string) => void;
  closeWindow: (id: number) => void;
  focusWindow: (id: number) => void;
};

const WindowManagerContext = createContext<WindowManagerValue | null>(null);

export const useWindowManager = () => {
  const value = useContext(WindowManagerContext);
  if (!value) {
    throw new Error(
      "useWindowManager must be used inside WindowManagerProvider",
    );
  }
  return value;
};

// Where a new window appears, given how many are already open.
function cascadePosition(openCount: number): { x: number; y: number } {
  return { x: 60 + openCount * 20, y: 60 + openCount * 20 };
}

export const WindowManagerProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  // One counter hands out both ids and z-order. It only ever increases, so the
  // newest or most recently focused window always has the highest z.
  const counter = useRef(0);

  const openWindow = useCallback((title: string, href: string) => {
    const n = ++counter.current;
    setWindows((prev) => [
      ...prev,
      {
        id: n,
        title,
        href,
        ...cascadePosition(prev.length),
        maximized: false,
        w: 480,
        h: 360,
        z: n,
      },
    ]);
  }, []);

  const closeWindow = useCallback((id: number) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const focusWindow = useCallback((id: number) => {
    const z = ++counter.current;
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, z } : w)));
  }, []);

  const moveWindow = useCallback((id: number, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const toggleMaximize = useCallback((id: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)),
    );
  }, []);

  const resizeWindow = useCallback((id: number, w: number, h: number) => {
    setWindows((prev) => prev.map((win) => (win.id === id ? { ...win, w, h } : win)));
  }, []);

  const value = useMemo(
    () => ({ openWindow, closeWindow, focusWindow }),
    [openWindow, closeWindow, focusWindow],
  );

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
      {windows.map((w) => (
        <FloatingWindow
          key={w.id}
          window={w}
          onClose={() => closeWindow(w.id)}
          onFocus={() => focusWindow(w.id)}
          onMove={(x, y) => moveWindow(w.id, x, y)}
          onResize={(width, height) => resizeWindow(w.id, width, height)}
          onToggleMaximize={() => toggleMaximize(w.id)}
        />
      ))}
    </WindowManagerContext.Provider>
  );
};
