import type { Folder } from "../../types/Folder";
import { PersonalWebsite } from "../files/projects/PersonalWebsite";

export const ProjectsFolder: Folder = {
  name: "Projects",
  children: [PersonalWebsite],
  type: "folder",
};
