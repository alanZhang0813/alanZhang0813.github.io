"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Breadcrumb } from "./Breadcrumb";
import styles from "./Window.module.css";

export const Window = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  // Inside a floating window, tell the parent where we are so its title bar
  // can show our path.
  useEffect(() => {
    if (window.self !== window.top) {
      window.parent.postMessage(
        { type: "embed-pathname", pathname },
        window.location.origin,
      );
    }
  }, [pathname]);

  return (
    <div className={styles.desktop}>
      <div className={styles.window}>
        <div className={styles.titleBar}>
          <Breadcrumb pathname={pathname} />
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
