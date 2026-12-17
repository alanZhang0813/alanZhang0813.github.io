"use client";

import Link from "next/link";
import type { File } from "../types/File";
import type { Folder } from "../types/Folder";
import { icons } from "../lib/icons";
import { PixelIcon } from "./PixelIcon";
import styles from "./FileTile.module.css";

type FileTileProps = Pick<File | Folder, "name" | "type"> & {
  href: string;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onOpenMenu: (x: number, y: number) => void;
};

export const FileTile = ({
  name,
  type,
  href,
  selected,
  onSelect,
  onOpen,
  onOpenMenu,
}: FileTileProps) => {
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
        textDecoration: "none",
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={onOpen}
      onContextMenu={(e) => {
        e.preventDefault();
        onSelect();
        onOpenMenu(e.clientX, e.clientY);
      }}
    >
      <PixelIcon rows={icons[type] ?? icons.text} />
      <span style={{ fontSize: "10px", whiteSpace: "nowrap" }}>{name}</span>
    </Link>
  );
};
