"use client";

import { ButtonType } from "../types/Button";
import CostumeLink from "./CostumeLink";

export function ProjectButton() {
  const projectButton: ButtonType = {
    text: "View projects",
    text_color: "#0b0d10",
    bg_color: "#7cf5c8",
  };

  return <CostumeLink button={projectButton} link={"#projects"} />;
}
