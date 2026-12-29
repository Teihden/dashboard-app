import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledInputProps } from "../config";

export const getInputStyles =
  ({ componentSize, variant, isHover = false, isFocus = false, isInvalid = false }: IStyledInputProps) =>
  (theme: Theme): CSSObject => ({
    cursor: "default",
    display: "flex",
    width: "100%",
    maxWidth: "100%",
    height: theme.input.sizes[componentSize].height,
    paddingInline: theme.input.sizes[componentSize].paddingInline,
    borderColor: theme.input.variants[variant].borderColor,
    borderStyle: "solid",
    borderWidth: theme.input.borderWidth,
    borderRadius: theme.input.borderRadius,
    fontSize: theme.input.fontSize,
    lineHeight: theme.input.lineHeight,
    color: theme.input.variants[variant].color,
    appearance: "none",
    background: theme.input.variants[variant].bg,
    boxShadow: "none",
    transition: `${theme.default.transitionDuration} ease-in-out`,
    WebkitTapHighlightColor: "transparent",
    "@supports (-ms-ime-align: auto)": {
      "&::-ms-clear, &::-ms-reveal": {
        display: "none",
      },
    },
    "@media (hover: hover)": {
      "&:hover": {
        borderColor: theme.input.variants[variant].hover.borderColor,
        color: theme.input.variants[variant].hover.color,
        background: theme.input.variants[variant].hover.bg,
      },
      "&::placeholder": {
        color: theme.input.variants[variant].hover.placeholderColor,
      },
    },
    '&[type="search"]': {
      "&::-webkit-search-cancel-button, &::-webkit-search-decoration, &::-webkit-search-results-button, &::-webkit-search-results-decoration": {
        appearance: "none",
      },
    },
    "&::-webkit-auto-fill-button, &::-webkit-caps-lock-indicator, &::-webkit-credentials-auto-fill-button": {
      display: "none",
    },
    "&::-webkit-contacts-auto-fill-button": {
      pointerEvents: "none",
      position: "absolute",
      right: 0,
      // WebKit sets the contacts autofill button display inline with !important.
      display: "none !important",
      visibility: "hidden",
    },
    "&:focus": {
      outline: "none",
    },
    "&::placeholder": {
      font: "inherit",
      color: theme.input.variants[variant].placeholderColor,
    },
    "&:focus-visible": {
      borderColor: theme.input.variants[variant].focus.borderColor,
      color: theme.input.variants[variant].focus.color,
      background: theme.input.variants[variant].focus.bg,
      "&::placeholder": {
        color: theme.input.variants[variant].focus.placeholderColor,
      },
    },
    "&:invalid": {
      borderColor: theme.input.variants[variant].invalid.borderColor,
      color: theme.input.variants[variant].invalid.color,
      background: theme.input.variants[variant].invalid.bg,
      "&::placeholder": {
        color: theme.input.variants[variant].invalid.placeholderColor,
      },
    },
    "&:disabled, &[disabled]": {
      cursor: "not-allowed",
      borderColor: theme.input.variants[variant].disabled.borderColor,
      color: theme.input.variants[variant].disabled.color,
      background: theme.input.variants[variant].disabled.bg,
      "&::placeholder": {
        color: theme.input.variants[variant].disabled.placeholderColor,
      },
    },
    ...(isHover && {
      pointerEvents: "none",
      borderColor: theme.input.variants[variant].hover.borderColor,
      color: theme.input.variants[variant].hover.color,
      background: theme.input.variants[variant].hover.bg,
      "&::placeholder": {
        font: "inherit",
        color: theme.input.variants[variant].hover.placeholderColor,
      },
    }),
    ...(isFocus && {
      pointerEvents: "none",
      borderColor: theme.input.variants[variant].focus.borderColor,
      color: theme.input.variants[variant].focus.color,
      background: theme.input.variants[variant].focus.bg,
      "&::placeholder": {
        font: "inherit",
        color: theme.input.variants[variant].focus.placeholderColor,
      },
    }),
    ...(isInvalid && {
      borderColor: theme.input.variants[variant].invalid.borderColor,
      color: theme.input.variants[variant].invalid.color,
      background: theme.input.variants[variant].invalid.bg,
      "&::placeholder": {
        font: "inherit",
        color: theme.input.variants[variant].invalid.placeholderColor,
      },
    }),
    // Defer the browser autofocus background-color transition to preserve the theme.
    "&:-webkit-autofill, &:-webkit-autofill:focus": {
      boxShadow: "none",
      transition: "background-color 0s 600000s",
    },
  });
