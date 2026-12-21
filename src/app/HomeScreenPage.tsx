import { TileGrid } from "../components/TileGrid";
import { root, itemHref } from "../lib/folders";

export default function HomeScreenPage() {
  return (
    <div>
      <main style={{ padding: "20px" }}>
        {/* <h1>Welcome to Alan Zhang's Website!</h1> */}
        <p>Note: right-click on a tile to open a dropdown menu.</p>
        <TileGrid
          items={root.children.map((c) => ({
            name: c.name,
            type: c.type,
            href: itemHref(c),
          }))}
        />
      </main>
    </div>
  );
}
