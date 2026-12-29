import { getSwiperStyles } from "@app/styles/vendors";
import type { CSSObject, Theme } from "@emotion/react";
import { fonts } from "./fonts";

export const getGlobalStyles = (theme: Theme): CSSObject[] => [
  { ":root": { colorScheme: "light dark" } },
  ...fonts,
  getSwiperStyles(theme),
  {
    "*": {
      scrollBehavior: "smooth",
      overscrollBehavior: "none",
      boxSizing: "border-box",
      margin: 0,
      padding: 0,
      border: 0,
      outline: "none",
      WebkitOverflowScrolling: "touch",
      "@supports (-webkit-touch-callout: none)": {
        WebkitTouchCallout: "none",
      },
      "@supports not selector(::-webkit-scrollbar)": {
        scrollbarColor: `${theme.scrollbar.thumbColor} ${theme.scrollbar.trackColor}`,
        scrollbarWidth: "thin",
      },
      "@media (prefers-reduced-motion: reduce)": {
        "&, &::before, &::after": {
          transition: "none !important",
          animation: "none !important",
        },
      },
      "&::before, &::after": {
        boxSizing: "border-box",
      },
      "&::-webkit-scrollbar": {
        width: theme.scrollbar.width,
        height: theme.scrollbar.height,
      },
      "&::-webkit-scrollbar-track": {
        borderRadius: theme.scrollbar.trackBorderRadius,
        backgroundColor: theme.scrollbar.trackColor,
      },
      "&::-webkit-scrollbar-thumb": {
        borderRadius: theme.scrollbar.thumbBorderRadius,
        backgroundColor: theme.scrollbar.thumbColor,
      },
    },
    "::selection": {
      color: theme.selection.color,
      background: theme.selection.bg,
    },
    html: {
      scrollbarGutter: "auto",
      overflow: "hidden auto",
      width: "100%",
      height: "100%",
      maxHeight: "100%",
      fontFamily: theme.html.fontFamily,
      fontSize: theme.html.fontSize,
      WebkitFontSmoothing: "antialiased",
      MozOsxFontSmoothing: "grayscale",
      "@supports (text-size-adjust: none)": {
        textSizeAdjust: "none",
      },
      "&[data-theme=\"light\"]": {
        colorScheme: "light",
      },
      "&[data-theme=\"dark\"]": {
        colorScheme: "dark",
      },
      "&.no-scroll": {
        overflow: "hidden",
      },
    },
    body: {
      display: "flex",
      flexFlow: "column nowrap",
      width: "100%",
      minWidth: theme.default.minWidth,
      height: "100%",
      minHeight: "100%",
      maxHeight: "100%",
      fontSize: theme.body.fontSize,
      fontWeight: theme.body.fontWeight,
      lineHeight: theme.body.lineHeight,
      color: theme.default.color,
      background: theme.default.bg,
    },
    svg: {
      display: "block",
      maxWidth: "100%",
      fill: "currentcolor",
      transition: `${theme.default.transitionDuration} ease-in-out`,
      "&:not(:last-child)": {
        marginBlock: theme.default.marginBlock,
      },
    },
    ".visually-hidden": {
      position: "absolute",
      overflow: "hidden",
      width: "1px",
      height: "1px",
      margin: "-1px",
      padding: 0,
      border: 0,
      whiteSpace: "nowrap",
      clipPath: "inset(100%)",
    },
    ".custom-react-tooltip.react-tooltip": {
      zIndex: theme.tooltip.zIndex,
      padding: theme.tooltip.padding,
      borderColor: theme.tooltip.borderColor,
      borderStyle: theme.tooltip.borderStyle,
      borderWidth: theme.tooltip.borderWidth,
      borderRadius: theme.tooltip.borderRadius,
      background: theme.tooltip.bg,
      boxShadow: theme.tooltip.boxShadow,
    },
  },
];
