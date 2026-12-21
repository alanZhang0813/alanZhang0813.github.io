"use client";

import Link from "next/link";
import styles from "./Window.module.css";

// Shows a URL path as C:\ALAN\folder\file. Each ancestor is a link. By default
// links use the Next router; pass onNavigate to handle navigation yourself
// (a floating window uses it to navigate its iframe instead of the page).
export const Breadcrumb = ({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: (href: string) => void;
}) => {
  // "/work-experience/some-file" -> ["work-experience", "some-file"]
  const segments = pathname.split("/").filter(Boolean);

  const crumb = (href: string, label: string) =>
    onNavigate ? (
      <a
        href={href}
        className={styles.crumb}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(href);
        }}
      >
        {label}
      </a>
    ) : (
      <Link href={href} className={styles.crumb}>
        {label}
      </Link>
    );

  return (
    <nav aria-label="Breadcrumb">
      {segments.length === 0 ? (
        <span aria-current="page">{"C:\\ALAN-ZHANG"}</span>
      ) : (
        crumb("/", "C:\\ALAN-ZHANG")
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
              crumb(href, label)
            )}
          </span>
        );
      })}
    </nav>
  );
};
