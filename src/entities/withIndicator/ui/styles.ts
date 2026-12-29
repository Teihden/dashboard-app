import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledWithIndicatorProps } from "../config";

export const getWithIndicatorStyles =
  ({ variant }: IStyledWithIndicatorProps) =>
  (theme: Theme): CSSObject => ({
    display: "flex",
    flexFlow: "row nowrap",
    gap: "0.75rem",
    alignItems: "center",
    ...(variant === "tertiary" && {
      position: "relative",
      width: "fit-content",
      "> *": { lineHeight: 1 },
    }),
    "&::before": {
      content: '""',
      display: "block",
      width: variant === "tertiary" ? "100%" : "0.5rem",
      height: variant === "primary" ? "1.25rem" : "0.5rem",
      borderRadius: variant === "secondary" ? "50%" : theme.default.borderRadius,
      background: variant === "tertiary" ? theme.palette.primary["25"] : theme.palette.primary["100"],
      ...(variant === "tertiary" && { position: "absolute", inset: "auto 0 0.5rem" }),
    },
  });
