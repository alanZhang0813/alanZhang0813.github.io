"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Window.module.css";

export const Window = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  // "/work-experience/some-file" -> ["work-experience", "some-file"]
  const segments = pathname.split("/").filter(Boolean);

  return (
    <div className={styles.desktop}>
      <div className={styles.window}>
        <div className={styles.titleBar}>
          <nav aria-label="Breadcrumb">
            {segments.length === 0 ? (
              <span aria-current="page">{"C:\\ALAN"}</span>
            ) : (
              <Link href="/" className={styles.crumb}>
                {"C:\\ALAN"}
              </Link>
            )}
            {segments.map((segment, i) => {
              // Each crumb links to the URL prefix up to and including itself.
              const href = "/" + segments.slice(0, i + 1).join("/");
              const label = decodeURIComponent(segment);
              const isLast = i === segments.length - 1;
              return (
                <span key={href}>
                  {"\\"}
                  {isLast ? (
                    <span aria-current="page">{label}</span>
                  ) : (
                    <Link href={href} className={styles.crumb}>
                      {label}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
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
