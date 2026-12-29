import type { CSSObject, Theme } from "@emotion/react";
import { keyframes } from "@emotion/react";
import type { IStyledLoaderProps } from "../config";

const rotate = keyframes({ from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } });

export const getLoaderStyles = ({ minHeight = "30rem" }: IStyledLoaderProps): CSSObject => ({
  display: "grid",
  placeItems: "center",
  width: "100%",
  height: "100%",
  minHeight: minHeight,
  padding: 0,
});

export const getLoaderWrapperStyles = (theme: Theme): CSSObject => ({
  display: "grid",
  gap: "1.5rem",
  justifyItems: "center",
  color: theme.default.color,
  textAlign: "center",
});

export const getLoaderSpinnerStyles = (theme: Theme): CSSObject => ({
  position: "relative",
  width: "7.8rem",
  height: "7.8rem",
  "&, &::before, &::after": {
    borderRadius: "50%",
  },
  "&::before, &::after": {
    content: '""',
    position: "absolute",
    inset: "50% auto auto 50%",
    transformOrigin: "center",
  },
  "&::before": {
    width: "5.8rem",
    height: "5.8rem",
    margin: "-2.9rem 0 0 -2.9rem",
    border: `0.2rem solid ${theme.mode === "light" ? theme.palette.dark[25] : theme.palette.darkGray[50]}`,
    borderLeftColor: theme.mode === "light" ? theme.palette.dark[100] : theme.palette.white[100],
    animation: `${rotate} 0.95s linear infinite`,
  },
  "&::after": {
    width: "7.8rem",
    height: "7.8rem",
    margin: "-3.9rem 0 0 -3.9rem",
    border: `0.2rem solid ${theme.mode === "light" ? theme.palette.dark[25] : theme.palette.darkGray[50]}`,
    borderLeftColor: theme.mode === "light" ? theme.palette.dark[100] : theme.palette.white[100],
    animation: `${rotate} 2.1s linear infinite reverse`,
  },
});

export const getLoaderSpinnerInnerStyles = (theme: Theme): CSSObject => ({
  position: "absolute",
  inset: "50% auto auto 50%",
  width: "6.8rem",
  height: "6.8rem",
  margin: "-3.4rem 0 0 -3.4rem",
  border: `0.2rem solid ${theme.mode === "light" ? theme.palette.dark[25] : theme.palette.darkGray[50]}`,
  borderLeftColor: theme.mode === "light" ? theme.palette.dark[100] : theme.palette.white[100],
  borderRadius: "50%",
  animation: `${rotate} 1.2s linear infinite`,
});

export const loaderMessageStyles: CSSObject = {
  margin: 0,
  fontSize: "2rem",
  lineHeight: 1.5,
};
