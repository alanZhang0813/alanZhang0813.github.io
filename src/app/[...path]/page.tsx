import { notFound } from "next/navigation";
import { BackLink } from "../../components/BackLink";
import { TileGrid } from "../../components/TileGrid";
import {
  findFile,
  findFolder,
  findRootFile,
  itemHref,
  root,
  slugify,
} from "../../lib/folders";
import type { Folder } from "../../types/Folder";

export const dynamicParams = false;

const Paragraphs = ({ text }: { text: string }) => (
  <>
    {text
      .trim()
      .split(/\n\s*\n/)
      .filter(Boolean)
      .map((paragraph, paragraphIndex) => (
        <p key={paragraphIndex}>
          {paragraph.split("\n").map((line, lineIndex, lines) => (
            <span key={lineIndex}>
              {line}
              {lineIndex < lines.length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
  </>
);

export function generateStaticParams() {
  const rootParams = root.children
    .filter((item) => item.type === "folder" || item.type === "text" || item.type === "image")
    .map((item) => ({ path: [slugify(item.name)] }));

  const nestedParams = root.children
    .filter((item): item is Folder => item.type === "folder")
    .flatMap((folder) =>
      folder.children
        .filter((item) => item.type === "text" || item.type === "image")
        .map((file) => ({
          path: [slugify(folder.name), slugify(file.name)],
        })),
    );

  return [...rootParams, ...nestedParams];
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;

  if (path.length === 1) {
    const folder = findFolder(path[0]);
    if (folder) {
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

    const file = findRootFile(path[0]);
    if (file) {
      return (
        <main style={{ padding: "20px" }}>
          <BackLink />
          <h1>{file.name}</h1>
          {file.type === "text" ? (
            <Paragraphs text={file.body} />
          ) : file.type === "image" ? (
            <img src={file.url} alt={file.name} />
          ) : (
            notFound()
          )}
        </main>
      );
    }
  }

  if (path.length === 2) {
    const folder = findFolder(path[0]);
    const file =
      folder && folder.type === "folder" ? findFile(folder, path[1]) : undefined;

    if (folder && file) {
      return (
        <main style={{ padding: "20px" }}>
          <BackLink />
          <h1>{file.name}</h1>
          {file.type === "text" ? (
            <Paragraphs text={file.body} />
          ) : file.type === "image" ? (
            <img src={file.url} alt={file.name} />
          ) : (
            notFound()
          )}
        </main>
      );
    }
  }

  notFound();
}
