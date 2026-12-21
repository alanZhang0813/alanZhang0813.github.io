import type { Folder } from "../../types/Folder";
import { QCi } from "../files/work_experience/QCi";
import { UKG } from "../files/work_experience/UKG";
import { FactSet } from "../files/work_experience/FactSet";
import { SaintGobain } from "../files/work_experience/SaintGobain";

export const WorkExperienceFolder: Folder = {
  name: "Work Experience",
  children: [QCi, UKG, FactSet, SaintGobain],
  type: "folder",
};
