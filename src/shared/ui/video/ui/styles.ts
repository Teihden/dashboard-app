import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledPlayBtn } from "@shared/ui/video/config";

export const getVideoStyles = (theme: Theme): CSSObject => ({
  userSelect: "none",
  overflow: "hidden",
  display: "block",
  width: "100%",
  height: "100%",
  border: 0,
  borderRadius: theme.default.borderRadius,
  objectFit: "cover",
  background: theme.mode === "light" ? theme.palette.darkGray["100"] : theme.palette.washDark["100"],
  boxShadow: "none",
  transition: `${theme.default.transitionDuration} ease`,
});

export const getPlayBtnStyles =
  ({ isPlaying = false }: IStyledPlayBtn) =>
  (theme: Theme): CSSObject => ({
    pointerEvents: "none",
    cursor: "pointer",
    position: "absolute",
    inset: "50% auto auto 50%",
    transform: "translate(-50%, -50%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "15rem",
    height: "15rem",
    padding: 0,
    border: "none",
    borderRadius: "50%",
    color: theme.palette.primary["100"],
    background: theme.palette.white["75"],
    fontSize: 72,
    transition: `${theme.default.transitionDuration} ease-in-out`,
    [theme.bp.down("mobile")]: {
      width: "9.25rem",
      height: "9.25rem",
      fontSize: 40,
    },
    ...(isPlaying && {
      transform: "translate(-50%, -50%) scale(0.8)",
      visibility: "hidden",
      opacity: 0,
    }),
  });

export const getVideoWrapperStyles = (theme: Theme): CSSObject => ({
  cursor: "pointer",
  position: "relative",
  display: "block",
  width: "100%",
  height: "auto",
  maxHeight: "100%",
  "@media (hover: hover)": {
    "&:hover": {
      ".video-play-btn": {
        color: theme.palette.primary["75"],
        background: theme.palette.white["50"],
      },
    },
  },
});

export const getPlaybackButtonStyles = (theme: Theme): CSSObject => ({
  cursor: "pointer",
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  padding: 0,
  border: 0,
  borderRadius: theme.default.borderRadius,
  appearance: "none",
  background: "transparent",
  WebkitTapHighlightColor: "transparent",
  "&:focus-visible": {
    outline: theme.btn.outline,
    outlineOffset: "0.25rem",
  },
});
