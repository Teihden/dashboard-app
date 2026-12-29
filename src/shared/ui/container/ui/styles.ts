import type { CSSObject, Theme } from "@emotion/react";

export const getContainerStyles = (theme: Theme): CSSObject => ({
  width: "100%",
  maxWidth: theme.container.maxWidth,
  margin: "auto",
  paddingInline: theme.container.paddingInline.desktop,
  [theme.bp.down("tablet")]: {
    paddingInline: theme.container.paddingInline.tablet,
  },
  [theme.bp.down("mobile")]: {
    paddingInline: theme.container.paddingInline.mobile,
  },
});
