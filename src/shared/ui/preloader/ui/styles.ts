import type { CSSObject, Theme } from "@emotion/react";

export const getPreloaderStyles = (theme: Theme): CSSObject => ({
  display: "flex",
  flexFlow: "column nowrap",
  gap: "5.25rem",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  maxWidth: "67.5rem",
  margin: "auto 12.75rem",
  [theme.bp.down("mobile")]: {
    margin: "auto 4.5rem",
  },
  ".progress-bar": {
    width: "100%",
  },
});

export const logoStyles: CSSObject = {
  display: "flex",
  width: "34rem",
  height: "7.375rem",
  svg: {
    display: "block",
    width: "100%",
    height: "100%",
  },
};
