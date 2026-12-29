import type { CSSObject, Theme } from "@emotion/react";
import type { IOverlayProps } from "@shared/ui/overlay";
import type { IHeaderInnerMenuProps, IStyledBtn } from "../config";

type THeaderOverlayStyleProps = Pick<IOverlayProps, "isVisible">;

export const getHeaderStyles = (theme: Theme): CSSObject => ({
  display: "flex",
  justifyContent: "space-between",
  paddingBlock: theme.header.paddingBlock.desktop,
  [theme.bp.down("tablet")]: {
    paddingBlock: theme.header.paddingBlock.tablet,
  },
  [theme.bp.down("mobile")]: {
    paddingBlock: theme.header.paddingBlock.mobile,
  },
});

export const getHeaderLeftInnerStyles = (theme: Theme): CSSObject => ({
  display: "flex",
  gap: "7.5rem",
  alignItems: "center",
  [theme.bp.down("tablet")]: {
    gap: 0,
  },
});

export const getHeaderRightInnerStyles = (theme: Theme): CSSObject => ({
  display: "flex",
  gap: "3rem",
  alignItems: "center",
  [theme.bp.down("mobile")]: {
    gap: "2rem",
  },
});

export const headerNavStyles: CSSObject = {
  display: "flex",
  gap: "4rem",
  alignItems: "center",
};

export const getHeaderMenuStyles = (theme: Theme): CSSObject => ({
  margin: 0,
  [theme.bp.down("tablet")]: {
    margin: "0 4rem 0 0",
  },
  [theme.bp.down("mobile")]: {
    margin: "0 2rem 0 0",
  },
});

export const getHeaderInnerMenuStyles =
  ({ isMenuOpen = false }: IHeaderInnerMenuProps) =>
  (theme: Theme): CSSObject => ({
    cursor: "default",
    transform: isMenuOpen ? "translate3d(0, 0, 0)" : "translate3d(-100%, 0, 0)",
    display: "flex",
    width: "100%",
    maxWidth: "55rem",
    height: "100%",
    padding: `2.5rem 3rem 3rem ${theme.container.paddingInline.tablet}`,
    background: theme.palette.white["100"],
    transition: `transform ${theme.default.transitionDuration} ${isMenuOpen ? ".2s" : "0s"} ease-in-out`,
    [theme.bp.down("mobile")]: {
      padding: `2rem ${theme.container.paddingInline.mobile} 2rem`,
    },
  });

export const logoStyles: CSSObject = {
  display: "flex",
  flexShrink: 0,
};

export const getNavBtnStyles = ({ isTooltipOpen = false }: IStyledBtn): CSSObject => ({
  svg: {
    transform: isTooltipOpen ? "rotateX(180deg)" : "rotateX(0deg)",
  },
});

export const menuBtnStyles: CSSObject = {
  padding: "0 0 0 2rem",
};

export const getOverlayStyles =
  ({ isVisible = false }: THeaderOverlayStyleProps) =>
  (theme: Theme): CSSObject => ({
    cursor: "pointer",
    inset: "11rem 0 0",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    background: "transparent",
    backdropFilter: "blur(1rem)",
    transition: `opacity ${theme.default.transitionDuration} ${isVisible ? "0s" : ".2s"} ease-in-out`,
  });

export const getAccordionStyles = (theme: Theme): CSSObject => ({
  padding: "2rem",
  borderRadius: theme.default.borderRadius,
  background: theme.palette.gray["100"],
});
