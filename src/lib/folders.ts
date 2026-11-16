import type { Folder } from "../types/Folder";
import type { File } from "../types/File";
import { WorkExperienceFolder } from "../data/folders/WorkExperienceFolder";
import { HobbiesFolder } from "../data/folders/HobbiesFolder";
import { EducationFolder } from "../data/folders/EducationFolder";
import { ProjectsFolder } from "../data/folders/ProjectsFolder";
import { Resume } from "../data/files/Resume";

export const root: Folder = {
  name: "root",
  type: "folder",
  children: [
    WorkExperienceFolder,
    HobbiesFolder,
    EducationFolder,
    ProjectsFolder,
    Resume,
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

export const itemHref = (item: File | Folder, parentFolder?: Folder) =>
  item.type === "folder"
    ? folderHref(item)
    : parentFolder
      ? fileHref(parentFolder, item.name)
      : item.type === "link"
        ? item.url
        : `/${slugify(item.name)}`
          ? item.type === "pdf"
            ? item.url
            : `/${slugify(item.name)}`
          : `/${slugify(item.name)}`;

export const findFolder = (slug: string) =>
  root.children.find((f) => slugify(f.name) === slug);

export const findFile = (folder: Folder, slug: string) =>
  folder.children.find((f) => slugify(f.name) === slug);
