import type { CSSObject, Theme } from "@emotion/react";

export const getSectionStyles = (theme: Theme): CSSObject => ({
  "&:not(:last-child)": {
    marginBlock: theme.section.marginBlock.desktop,
    [theme.bp.down("tablet")]: {
      marginBlock: theme.section.marginBlock.tablet,
    },
    [theme.bp.down("mobile")]: {
      marginBlock: theme.section.marginBlock.mobile,
    },
  },
});

export const getHeaderStyles = (theme: Theme): CSSObject => ({
  "&:not(:last-child)": {
    marginBlock: theme.section.header.marginBlock.desktop,
    [theme.bp.down("tablet")]: {
      marginBlock: theme.section.header.marginBlock.tablet,
    },
    [theme.bp.down("mobile")]: {
      marginBlock: theme.section.header.marginBlock.mobile,
    },
  },
});

export const footerStyles: CSSObject = {
  display: "block",
};

export const getContentStyles = (theme: Theme): CSSObject => ({
  "&:not(:last-child)": {
    marginBlock: theme.section.content.marginBlock.desktop,
    [theme.bp.down("tablet")]: {
      marginBlock: theme.section.content.marginBlock.tablet,
    },
    [theme.bp.down("mobile")]: {
      marginBlock: theme.section.content.marginBlock.mobile,
    },
  },
});
