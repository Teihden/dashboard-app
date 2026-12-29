import type { CSSObject, Theme } from "@emotion/react";

export const getSlideWrapperStyles = (theme: Theme): CSSObject => ({
  width: "100%",
  height: "100%",
  opacity: 1,
  transition: `${theme.default.transitionDuration} ease`,
});

export const navigationStyles: CSSObject = {
  pointerEvents: "none",
  position: "absolute",
  zIndex: 1,
  inset: "50% 1.5rem auto",
  transform: "translateY(-50%)",
  display: "flex",
  gap: "1rem",
  justifyContent: "space-between",
  margin: 0,
  padding: 0,
  listStyle: "none",
};

export const navigationItemStyles: CSSObject = {
  pointerEvents: "auto",
  width: "fit-content",
  height: "fit-content",
  margin: 0,
  padding: 0,
};

export const navigationBtnStyles: CSSObject = {
  display: "flex",
};

export const paginationStyles: CSSObject = {
  "&&": {
    position: "absolute",
    zIndex: 1,
    inset: "auto 1.5rem 2.5rem",
    transform: "none",
    display: "flex",
    flexDirection: "row",
    gap: "0.75rem",
    alignItems: "center",
    justifyContent: "center",
    width: "fit-content",
    margin: "0 auto",
    padding: 0,
  },
  "&:empty": {
    display: "none",
  },
};

export const getSliderStyles = (theme: Theme): CSSObject => ({
  position: "relative",
  maxWidth: "100%",
  ".swiper": {
    display: "block",
    maxWidth: "100%",
  },
  ".swiper-slide": {
    display: "block",
    maxWidth: "100%",
    height: "100%",
    borderRadius: theme.default.borderRadius,
    background: theme.mode === "light" ? theme.palette.gray["75"] : theme.palette.washDark["100"],
    "&:has(.swiper-lazy-preloader)": {
      ".slider-slide-wrapper": {
        pointerEvents: "none",
        opacity: 0,
      },
    },
  },
});
