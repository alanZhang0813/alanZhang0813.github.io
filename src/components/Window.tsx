"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import styles from "./Window.module.css";

// Turns a URL pathname like "/projects/my-file" into a title-bar path.
function toWindowsPath(pathname: string): string {
  return "C:\\ALAN" + decodeURIComponent(pathname).replace(/\//g, "\\");
}

export const Window = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return (
    <div className={styles.desktop}>
      <div className={styles.window}>
        <div className={styles.titleBar}>
          <span>{toWindowsPath(pathname)}</span>
          <div className={styles.controls}>
            <span />
            <span />
          </div>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
};
