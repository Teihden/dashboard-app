import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledImgProps } from "../config";

export const pictureStyles: CSSObject = {
  pointerEvents: "none",
  userSelect: "none",
  display: "block",
  width: "100%",
  maxWidth: "100%",
  maxHeight: "100%",
};

export const getImgStyles =
  ({ isLoaded = false, isPlaceholder = false }: IStyledImgProps) =>
  (theme: Theme): CSSObject => ({
    pointerEvents: "none",
    userSelect: "none",
    overflow: "hidden",
    display: "block",
    width: "100%",
    maxWidth: "100%",
    maxHeight: "100%",
    border: 0,
    borderRadius: theme.default.borderRadius,
    objectFit: isPlaceholder ? "contain" : "cover",
    objectPosition: "center",
    background: theme.mode === "light" ? theme.palette.darkGray["100"] : theme.palette.washDark["100"],
    boxShadow: "none",
    transition: `${theme.default.transitionDuration} ease`,
    ...(!isLoaded && {
      opacity: 0.6,
      filter: "blur(1.25rem)",
    }),
  });
