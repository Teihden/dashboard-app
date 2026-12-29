import type { CSSObject } from "@emotion/react";
import type { IStyledBtn } from "../config";

export const getLanguageTogglerStyles = ({ isTooltipOpen = false }: IStyledBtn): CSSObject => ({
  display: "flex",
  svg: {
    transform: isTooltipOpen ? "rotateX(180deg)" : "rotateX(0deg)",
  },
});
