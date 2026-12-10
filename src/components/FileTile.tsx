"use client";

import Link from "next/link";
import type { File } from "../types/File";
import { Folder } from "../types/Folder";
import { icons } from "../lib/icons";
import styles from "./FileTile.module.css";
import { useRouter } from "next/navigation";

type FileTileProps = Pick<File | Folder, "name" | "type"> & {
  href: string;
  selected: boolean;
  onSelect: () => void;
};

export const FileTile = ({
  name,
  type,
  href,
  selected,
  onSelect,
}: FileTileProps) => {
  const router = useRouter();

  const onDoubleClick = () => {
    router.push(href);
  };

  return (
    <Link
      className={selected ? `${styles.tile} ${styles.selected}` : styles.tile}
      href={href}
      data-tile
      style={{
        minWidth: "150px",
        height: "100px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "inherit",
        textDecoration: "none",
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={onDoubleClick}
    >
      <span style={{ fontSize: "64px" }}>{icons[type] ?? "📄"}</span>
      <span style={{ fontSize: "10px", whiteSpace: "nowrap" }}>{name}</span>
    </Link>
  );
};
