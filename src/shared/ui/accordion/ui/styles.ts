import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledBtn, IStyledContentWrapper } from "../config";

export const getAccordionStyles = (theme: Theme): CSSObject => ({
  display: "flex",
  flexFlow: "column nowrap",
  padding: 0,
  borderRadius: theme.default.borderRadius,
});

export const getBtnStyles =
  ({ isOpen = false, isBtnActive = false }: IStyledBtn) =>
  (theme: Theme): CSSObject => ({
    pointerEvents: isBtnActive ? "unset" : "none",
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    color: theme.mode === "light" ? theme.palette.dark["100"] : theme.palette.white["100"],
    svg: {
      transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
      display: isBtnActive ? "block" : "none",
      color: theme.mode === "light" ? theme.palette.dark["50"] : theme.palette.white["50"],
    },
  });

export const headerStyles: CSSObject = {
  display: "block",
  padding: 0,
};

export const getContentWrapperStyles =
  ({ isVisible = false }: IStyledContentWrapper) =>
  (theme: Theme): CSSObject => ({
    overflow: isVisible ? "visible" : "hidden",
    transition: `height ${theme.default.transitionDuration} linear`,
  });

export const contentStyles: CSSObject = {
  marginBlock: "2.5rem 0",
};
