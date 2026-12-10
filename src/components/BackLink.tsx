"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Links to the parent of the current URL: "/a/b/c" -> "/a/b", "/a" -> "/".
export const BackLink = () => {
  const segments = usePathname().split("/").filter(Boolean);
  const parent = "/" + segments.slice(0, -1).join("/");

  return <Link href={parent}>← Back</Link>;
};
