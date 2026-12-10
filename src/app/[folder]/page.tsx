import { notFound } from "next/navigation";
import { root, slugify, findFolder, itemHref } from "../../lib/folders";
import { TileGrid } from "../../components/TileGrid";
import { BackLink } from "../../components/BackLink";
import { Folder } from "../../types/Folder";

export const dynamicParams = false;

export function generateStaticParams() {
  return root.children
    .filter((f): f is Folder => f.type === "folder")
    .map((f) => ({ folder: slugify(f.name) }));
}

export default async function FolderPage({
  params,
}: {
  params: Promise<{ folder: string }>;
}) {
  const { folder: slug } = await params;
  const folder = findFolder(slug);
  if (!folder || folder.type !== "folder") notFound();

  return (
    <main style={{ padding: "20px" }}>
      <BackLink />
      <h1>{folder.name}</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <TileGrid
          items={folder.children.map((file) => ({
            name: file.name,
            type: file.type,
            href: itemHref(file, folder),
          }))}
        />
      </div>
    </main>
  );
}
