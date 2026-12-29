import type { CSSObject, Theme } from "@emotion/react";

export const getHeaderStyles = (theme: Theme): CSSObject => ({
  position: "sticky",
  zIndex: theme.header.zIndex,
  inset: "0 0 auto",
  width: "100%",
  background: theme.header.bg,
  [theme.bp.down("tablet")]: {
    boxShadow: theme.palette.shadow["2"],
  },
});

export const getMainStyles = (theme: Theme): CSSObject => ({
  position: "relative",
  display: "flex",
  flexFlow: "column nowrap",
  flexGrow: 1,
  paddingBlock: theme.main.paddingBlock.desktop,
  [theme.bp.down("tablet")]: {
    paddingBlock: theme.main.paddingBlock.tablet,
  },
  [theme.bp.down("mobile")]: {
    paddingBlock: theme.main.paddingBlock.mobile,
  },
});

export const layoutStyles: CSSObject = {
  display: "flex",
  flexFlow: "column nowrap",
  flexGrow: 1,
  width: "100%",
  maxWidth: "100%",
};
