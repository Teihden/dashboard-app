import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledOverlayProps } from "../config";

export const getOverlayStyles =
  ({ isVisible = true, background = null, opacity = null, backdropFilter = null }: IStyledOverlayProps) =>
  (theme: Theme): CSSObject => ({
    pointerEvents: isVisible ? "auto" : "none",
    position: "fixed",
    zIndex: theme.overlay.zIndex,
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    opacity: isVisible ? (opacity ?? 1) : 0,
    background: background ?? theme.overlay.bg,
    backdropFilter: backdropFilter ?? "none",
    transition: `opacity ${theme.default.transitionDuration} ease-in-out`,
  });

export const getCloseButtonStyles = (theme: Theme): CSSObject => ({
  cursor: "pointer",
  position: "absolute",
  zIndex: -1,
  inset: 0,
  padding: 0,
  border: 0,
  appearance: "none",
  background: "transparent",
  "&:focus-visible": {
    outline: theme.btn.outline,
    outlineOffset: "-0.25rem",
  },
});
