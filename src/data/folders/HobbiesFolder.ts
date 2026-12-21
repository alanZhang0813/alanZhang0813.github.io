import type { Folder } from "../../types/Folder";
import { Chess } from "../files/hobbies/Chess";
import { Movies } from "../files/hobbies/Movies";

export const HobbiesFolder: Folder = {
  name: "Hobbies",
  children: [Chess, Movies],
  type: "folder",
};
