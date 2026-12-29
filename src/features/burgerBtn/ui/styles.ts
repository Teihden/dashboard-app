import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledBurgerBtnProps } from "../config";

export const getBarStyles = (theme: Theme): CSSObject => ({
  display: "block",
  flexShrink: 0,
  width: "2.25rem",
  height: "0.375rem",
  borderRadius: "0.5rem",
  background: theme.palette.dark["100"],
  transition: `${theme.default.transitionDuration} ease-in-out`,
});

export const getBtnStyles = ({ isBurgerBtnActive = false }: IStyledBurgerBtnProps): CSSObject => ({
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
  ...(isBurgerBtnActive && {
    "> div": {
      "&:nth-of-type(1)": { transform: "translateY(0.875rem) rotate(-45deg)" },
      "&:nth-of-type(2)": { opacity: 0 },
      "&:nth-of-type(3)": { transform: "translateY(-0.875rem) rotate(45deg)" },
    },
  }),
  "@media (hover: hover)": {
    "&:hover > div": {
      background: "currentcolor",
      "&:nth-of-type(1)": { transform: isBurgerBtnActive ? "translateY(0.75rem) rotate(-35deg)" : "translateY(0.25rem) rotate(-4.5deg)" },
      "&:nth-of-type(2)": { opacity: isBurgerBtnActive ? 0.1 : 0.9 },
      "&:nth-of-type(3)": { transform: isBurgerBtnActive ? "translateY(-0.75rem) rotate(35deg)" : "translateY(-0.25rem) rotate(4.5deg)" },
    },
  },
  "&:active > div": { background: "currentcolor" },
});
