"use client";

import { ButtonType } from "../types/Button";
import CostumeButton from "./CostumeButton";

export function ProjectButton() {
  const projectButton: ButtonType = {
    text: "View projects",
    text_color: "#0b0d10",
    bg_color: "#7cf5c8",
  };

  const handleClick = () => {
    console.log("Showing Projects");
  };

  return <CostumeButton button={projectButton} action={handleClick} />;
}
