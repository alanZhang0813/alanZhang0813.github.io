"use client";

import { useState, useEffect } from "react";
import { FileTile } from "./FileTile";
import type { File } from "../types/File";

export const TileGrid = ({
  items,
}: {
  items: { name: string; type: File["type"] | "folder"; href: string }[];
}) => {
  const [selectedName, setSelectedName] = useState<string | null>(null);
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
        />
      ))}
    </div>
  );
};
