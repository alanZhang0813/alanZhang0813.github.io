import type { Folder } from "../types/Folder";
import type { File } from "../types/File";
import { WorkExperienceFolder } from "../data/folders/WorkExperienceFolder";
import { HobbiesFolder } from "../data/folders/HobbiesFolder";
import { EducationFolder } from "../data/folders/EducationFolder";
import { ProjectsFolder } from "../data/folders/ProjectsFolder";
import { Resume } from "../data/files/Resume";
import { AboutMe } from "../data/files/AboutMe";

export const root: Folder = {
  name: "root",
  type: "folder",
  children: [
    WorkExperienceFolder,
    HobbiesFolder,
    EducationFolder,
    ProjectsFolder,
    Resume,
    AboutMe,
  ],
};

export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const folderHref = (folder: Folder) => `/${slugify(folder.name)}`;

export const fileHref = (folder: Folder, fileName: string) =>
  `${folderHref(folder)}/${slugify(fileName)}`;

export const itemHref = (item: File | Folder, parentFolder?: Folder) => {
  if (item.type === "folder") return folderHref(item);
  if (item.type === "link" || item.type === "pdf") return item.url;
  return parentFolder
    ? fileHref(parentFolder, item.name)
    : `/${slugify(item.name)}`;
};

export const findFolder = (slug: string) =>
  root.children.find(
    (item): item is Folder =>
      item.type === "folder" && slugify(item.name) === slug,
  );

export const findRootFile = (slug: string) =>
  root.children.find(
    (item): item is File =>
      item.type !== "folder" && slugify(item.name) === slug,
  );

export const findFile = (folder: Folder, slug: string) =>
  folder.children.find(
    (item): item is File =>
      item.type !== "folder" && slugify(item.name) === slug,
  );
