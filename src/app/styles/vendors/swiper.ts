import "swiper/swiper-bundle.css" with { type: "css" };
import type { CSSObject, Theme } from "@emotion/react";

export const getSwiperStyles = (theme: Theme): CSSObject => ({
  ":root": {
    "--swiper-theme-color": theme.palette.primary["100"],
  },
  "@keyframes swiper-preloader-spin": {
    "0%": {
      transform: "translate(-50%, -50%) rotate(0deg)",
    },
    "100%": {
      transform: "translate(-50%, -50%) rotate(360deg)",
    },
  },
  ".swiper-lazy-preloader": {
    "--swiper-preloader-width": "auto",
    "--swiper-preloader-max-height": "5.25rem",
    "--swiper-preloader-min-height": "3rem",
    "--swiper-preloader-height": "16%",
    "--swiper-preloader-margin-top": 0,
    "--swiper-preloader-margin-left": 0,
    "--swiper-preloader-z-index": 10,
    "--swiper-preloader-aspect-ratio": 1,
    "--swiper-preloader-transform": "translate(-50%, -50%)",
    zIndex: "var(--swiper-preloader-z-index)",
    transform: "var(--swiper-preloader-transform)",
    aspectRatio: "var(--swiper-preloader-aspect-ratio)",
    width: "var(--swiper-preloader-width)",
    height: "var(--swiper-preloader-height)",
    minHeight: "var(--swiper-preloader-min-height)",
    maxHeight: "var(--swiper-preloader-max-height)",
    marginTop: "var(--swiper-preloader-margin-top)",
    marginLeft: "var(--swiper-preloader-margin-left)",
  },
  ".swiper-lazy-preloader-white": {
    "--swiper-preloader-color": theme.palette.white["100"],
  },
  ".swiper-lazy-preloader-black": {
    "--swiper-preloader-color": theme.palette.black["100"],
  },
  ".swiper-pagination-bullets": {
    "--swiper-pagination-top": "auto",
    "--swiper-pagination-bottom": 0,
  },
  ".swiper-pagination-bullet": {
    "--swiper-pagination-bullet-display": "block",
    "--swiper-pagination-bullet-position": "relative",
    "--swiper-pagination-bullet-width": "1.25rem",
    "--swiper-pagination-bullet-height": "1.25rem",
    "--swiper-pagination-bullet-border-radius": "50%",
    "--swiper-pagination-bullet-overflow": "visible",
    "--swiper-pagination-color": theme.palette.white["100"],
    "--swiper-pagination-bullet-inactive-color": theme.palette.white["50"],
    "--swiper-pagination-bullet-horizontal-gap": 0,
    "--swiper-pagination-bullet-inactive-opacity": 1,
    "--swiper-pagination-bullet-outline": theme.default.outline,
    "--swiper-pagination-bullet-outline-offset": "0.25rem",
    position: "var(--swiper-pagination-bullet-position)" as CSSObject["position"],
    overflow: "var(--swiper-pagination-bullet-overflow)",
    display: "var(--swiper-pagination-bullet-display)" as CSSObject["display"],
    backgroundColor: "var(--swiper-pagination-bullet-inactive-color)",
    "&::after": {
      content: '""',
      position: "absolute",
      top: "50%",
      left: 0,
      transform: "translateY(-50%)",
      width: "100%",
      height: "2rem",
    },
    "&-active": {
      "--swiper-pagination-bullet-width": "3.25rem",
      "--swiper-pagination-bullet-border-radius": "6.25rem",
      "--swiper-pagination-bullet-overflow": "hidden",
      "&::before": {
        content: '""',
        position: "relative",
        left: 0,
        display: "block",
        width: "calc(var(--swiper-pagination-bullet-width) * (1 - var(--swiper-autoplay-progress, 0)))",
        height: "inherit",
        borderRadius: "var(--swiper-pagination-bullet-border-radius)",
        background: "var(--swiper-pagination-color)",
      },
    },
    "&:focus-visible": {
      outline: "var(--swiper-pagination-bullet-outline)",
      outlineOffset: "var(--swiper-pagination-bullet-outline-offset)",
    },
  },
});
