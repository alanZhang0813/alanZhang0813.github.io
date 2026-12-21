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
              {linkify(line)}
              {lineIndex < lines.length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
  </>
);

const linkIcon = (url: string) => {
  if (url.startsWith("mailto:")) {
    return { label: "Email", src: "/icons/email.svg" };
  }
  if (url.includes("linkedin.com")) {
    return { label: "LinkedIn", src: "/icons/linkedin.svg" };
  }
  if (url.includes("github.com")) {
    return { label: "GitHub", src: "/icons/github.svg" };
  }
  if (url.includes("chess.com")) {
    return { label: "Chess.com", src: "/icons/chess.svg" };
  }
  if (url.includes("letterboxd.com")) {
    return { label: "Letterboxd", src: "/icons/letterboxd.svg" };
  }
  return { label: "External link", src: "/icons/external.svg" };
};

const linkify = (text: string) =>
  text.split(/(https?:\/\/[^\s]+|mailto:[^\s]+)/g).map((part, index) => {
    if (!/^(?:https?:\/\/|mailto:)/.test(part)) return part;

    const { label, src } = linkIcon(part);
    const isEmail = part.startsWith("mailto:");
    return (
      <a
        key={index}
        href={part}
        target={isEmail ? undefined : "_blank"}
        rel={isEmail ? undefined : "noopener noreferrer"}
        aria-label={label}
        title={label}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "32px",
          height: "32px",
          marginRight: "12px",
          marginBottom: "10px",
          textDecoration: "none",
          verticalAlign: "middle",
        }}
      >
        <img
          src={src}
          alt=""
          width={32}
          height={32}
          style={{ display: "block" }}
        />
      </a>
    );
  });

export function generateStaticParams() {
  const rootParams = root.children
    .filter(
      (item) =>
        item.type === "folder" || item.type === "text" || item.type === "image",
    )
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
        <div>
          <header style={{ fontSize: "12px" }}>
            ↑ You can also use the breadcrumb to navigate!
          </header>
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
        </div>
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
      folder && folder.type === "folder"
        ? findFile(folder, path[1])
        : undefined;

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
