import type { CSSObject, Theme } from "@emotion/react";

export const getUserCardStyles = (theme: Theme): CSSObject => ({
  display: "grid",
  gridTemplateColumns: "auto 1fr",
  gap: "0.5rem 1rem",
  padding: "1.5rem",
  borderRadius: theme.default.borderRadius,
  background: theme.mode === "light" ? theme.palette.gray["100"] : theme.palette.washDark["100"],
});

export const getImgStyles = (theme: Theme): CSSObject => ({
  gridArea: "1 / 1 / 3 / 2",
  flexShrink: 0,
  width: "5.5rem",
  height: "5.5rem",
  background: theme.palette.gray[100],
});

export const nameStyles: CSSObject = {
  overflow: "hidden",
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 1,
  fontWeight: 500,
};

export const getTimestampStyles = (theme: Theme): CSSObject => ({
  color: theme.mode === "light" ? theme.palette.dark["75"] : theme.palette.white["75"],
});
