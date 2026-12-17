"use client";

import styles from "./FloatingWindow.module.css";

export type OpenWindow = {
  id: number;
  title: string;
  href: string;
  x: number;
  y: number;
  z: number;
};

export const FloatingWindow = ({
  window: win,
  onClose,
  onFocus,
}: {
  window: OpenWindow;
  onClose: () => void;
  onFocus: () => void;
}) => (
  <div
    className={styles.window}
    style={{ left: win.x, top: win.y, zIndex: 100 + win.z }}
    onMouseDown={onFocus}
  >
    <div className={styles.titleBar}>
      <span className={styles.title}>{win.title}</span>
      <button
        className={styles.close}
        aria-label={`Close ${win.title}`}
        onClick={onClose}
      />
    </div>
    <iframe className={styles.frame} title={win.title} src={win.href} />
  </div>
);
