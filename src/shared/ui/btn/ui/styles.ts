import { palette } from "@app/styles";
import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledBtnProps, IStyledIconProps } from "../config";

export const getBtnStyles =
  ({ size, variant, isActive = false, isHover = false, isDisabled = false, isRound = false, isSquare = false, isInline = false }: IStyledBtnProps) =>
  (theme: Theme): CSSObject => ({
    cursor: "pointer",
    userSelect: "none",
    display: isInline ? "inline-flex" : "flex",
    gap: theme.btn.sizes[size].gap,
    alignItems: "center",
    justifyContent: "center",
    width: "fit-content",
    height: isInline ? "auto" : theme.btn.sizes[size].height,
    paddingInline: isInline ? 0 : theme.btn.paddingInline,
    borderColor: theme.btn.variants[variant].borderColor,
    borderStyle: isInline ? "none" : "solid",
    borderWidth: isInline ? 0 : theme.btn.borderWidth,
    borderRadius: isInline ? 0 : theme.btn.borderRadius,
    fontFamily: "inherit",
    fontSize: theme.btn.fontSize,
    fontWeight: isInline ? "inherit" : theme.btn.fontWeight,
    lineHeight: theme.btn.lineHeight,
    color: theme.btn.variants[variant].color,
    textDecoration: "none",
    appearance: "none",
    background: isInline ? palette.transparent : theme.btn.variants[variant].bg,
    boxShadow: "none",
    transition: `${theme.default.transitionDuration} ease-in-out`,
    WebkitTapHighlightColor: "transparent",
    "@media (hover: hover)": {
      "&:hover": {
        borderColor: isInline ? palette.transparent : theme.btn.variants[variant].hover.borderColor,
        color: theme.btn.variants[variant].hover.color,
        background: isInline ? palette.transparent : theme.btn.variants[variant].hover.bg,
        svg: {
          color: theme.btn.variants[variant].hover.iconColor,
        },
      },
    },
    "&:focus": {
      outline: "none",
    },
    "&:focus-visible": {
      outline: theme.btn.outline,
      outlineOffset: "0.25rem",
    },
    "&:active": {
      borderColor: isInline ? palette.transparent : theme.btn.variants[variant].active.borderColor,
      color: theme.btn.variants[variant].active.color,
      background: isInline ? palette.transparent : theme.btn.variants[variant].active.bg,
      svg: {
        color: theme.btn.variants[variant].active.iconColor,
      },
    },
    "&:disabled, &[disabled]": {
      cursor: "not-allowed",
      borderColor: isInline ? palette.transparent : theme.btn.variants[variant].disabled.borderColor,
      color: theme.btn.variants[variant].disabled.color,
      background: isInline ? palette.transparent : theme.btn.variants[variant].disabled.bg,
      svg: {
        color: theme.btn.variants[variant].disabled.iconColor,
      },
    },
    ...(isHover && {
      pointerEvents: "none",
      borderColor: isInline ? palette.transparent : theme.btn.variants[variant].hover.borderColor,
      color: theme.btn.variants[variant].hover.color,
      background: isInline ? palette.transparent : theme.btn.variants[variant].hover.bg,
      svg: {
        color: theme.btn.variants[variant].hover.iconColor,
      },
    }),
    ...(isActive && {
      pointerEvents: "none",
      borderColor: isInline ? palette.transparent : theme.btn.variants[variant].active.borderColor,
      color: theme.btn.variants[variant].active.color,
      background: isInline ? palette.transparent : theme.btn.variants[variant].active.bg,
      svg: {
        color: theme.btn.variants[variant].active.iconColor,
      },
    }),
    ...(isDisabled && {
      pointerEvents: "none",
      borderColor: isInline ? palette.transparent : theme.btn.variants[variant].disabled.borderColor,
      color: theme.btn.variants[variant].disabled.color,
      background: isInline ? palette.transparent : theme.btn.variants[variant].disabled.bg,
      svg: {
        color: theme.btn.variants[variant].disabled.iconColor,
      },
    }),
    ...(isRound && {
      aspectRatio: 1,
      paddingInline: 0,
      borderRadius: "50%",
    }),
    ...(isSquare && {
      aspectRatio: "1 / 1",
      paddingInline: 0,
    }),
    "*": {
      pointerEvents: "none",
    },
  });

export const getIconStyles = ({ fontSize }: IStyledIconProps): CSSObject => ({
  display: "inline-flex",
  flex: "0 0 auto",
  fontSize,
});
