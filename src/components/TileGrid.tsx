"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { FileTile } from "./FileTile";
import { DropdownMenu } from "./DropdownMenu";
import { useWindowManager } from "./WindowManager";
import type { File } from "../types/File";

type Item = { name: string; type: File["type"] | "folder"; href: string };

export const TileGrid = ({ items }: { items: Item[] }) => {
  const router = useRouter();
  const { openWindow } = useWindowManager();
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number; item: Item } | null>(
    null,
  );
  const closeMenu = useCallback(() => setMenu(null), []);

  // PDFs and external links aren't pages in this app, so skip the Next router.
  const openItem = (item: Item) => {
    if (item.type === "pdf" || item.type === "link") {
      window.open(item.href, "_blank", "noopener");
    } else {
      router.push(item.href);
    }
  };

  // PDFs and external links can't be shown reliably in a floating window
  // (external sites usually refuse to load in an iframe), so use a new tab.
  const openInWindow = (item: Item) => {
    if (item.type === "pdf" || item.type === "link") {
      openItem(item);
    } else {
      openWindow(item.name, item.href);
    }
  };

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-tile]")) {
        setSelectedName(null);
      }
    };

    document.addEventListener("click", handleGlobalClick);
    return () => {
      document.removeEventListener("click", handleGlobalClick);
    };
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      {items.map((item) => (
        <FileTile
          key={item.name}
          name={item.name}
          type={item.type}
          href={item.href}
          selected={selectedName === item.name}
          onSelect={() => setSelectedName(item.name)}
          onOpen={() => openItem(item)}
          onOpenMenu={(x, y) => setMenu({ x, y, item })}
        />
      ))}
      {menu && (
        <DropdownMenu
          x={menu.x}
          y={menu.y}
          onClose={closeMenu}
          items={[
            { label: "Open", onClick: () => openItem(menu.item) },
            {
              label: "Open in new window",
              onClick: () => openInWindow(menu.item),
            },
          ]}
        />
      )}
    </div>
  );
};
