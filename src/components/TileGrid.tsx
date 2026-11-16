"use client";

import { useState } from "react";
import { FileTile } from "./FileTile";
import type { File } from "../types/File";

export const TileGrid = ({
  items,
}: {
  items: { name: string; type: File["type"] | "folder"; href: string }[];
}) => {
  const [selectedName, setSelectedName] = useState<string | null>(null);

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
