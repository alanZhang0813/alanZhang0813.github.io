import type { Folder } from "../../types/Folder";
import { QCi } from "../files/QCi";
import { UKG } from "../files/UKG";
import { FactSet } from "../files/FactSet";
import { SaintGobain } from "../files/SaintGobain";

export const WorkExperienceFolder: Folder = {
  name: "Work Experience",
  children: [QCi, UKG, FactSet, SaintGobain],
  type: "folder",
};
