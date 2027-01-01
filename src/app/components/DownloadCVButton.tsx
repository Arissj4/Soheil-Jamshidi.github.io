"use client";

import { ButtonType } from "../types/Button";
import CostumeButton from "./CostumeButton";

export function DownloadCVButton() {
  const donwloadCVButton: ButtonType = {
    text: "Download CV",
    text_color: "#e9ecef",
    border: "1px solid #3a444d",
  };

  return (
    <CostumeButton
      button={donwloadCVButton}
      action={"CV-Soheil-Jamshidi.pdf"}
    />
  );
}
