"use client";

import { useEffect } from "react";

export type MenuItem = { label: string; onClick: () => void };

type DropdownMenuProps = {
  x: number;
  y: number;
  items: MenuItem[];
  onClose: () => void;
};

export const DropdownMenu = ({ x, y, items, onClose }: DropdownMenuProps) => {
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-menu]")) onClose();
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <ul
      role="menu"
      data-menu
      style={{
        position: "fixed",
        top: y,
        left: x,
        zIndex: 1000,
        margin: 0,
        padding: "4px",
        listStyle: "none",
        background: "var(--gb-lightest)",
        border: "4px solid var(--gb-darkest)",
        boxShadow: "4px 4px 0 var(--gb-darkest)",
      }}
    >
      {items.map((item) => (
        <li key={item.label} role="none">
          <button
            role="menuitem"
            onClick={() => {
              item.onClick();
              onClose();
            }}
            style={{
              display: "block",
              width: "100%",
              padding: "6px 10px",
              font: "inherit",
              fontSize: "10px",
              color: "inherit",
              textAlign: "left",
              whiteSpace: "nowrap",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
};
