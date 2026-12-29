import type { CSSObject, Theme } from "@emotion/react";
import type { IResolvedTitleStyleProps } from "../config";

export const getTitleStyles =
  ({ variant, variantLevel, marginBlock }: IResolvedTitleStyleProps) =>
  (theme: Theme): CSSObject => {
    const typography: Partial<Record<IResolvedTitleStyleProps["variantLevel"], CSSObject>> = theme[variant];

    return {
      color: theme.mode === "light" ? theme.palette.dark["100"] : theme.palette.white["100"],
      "&:not(:last-child)": {
        marginBlock: marginBlock ?? theme.default.marginBlock,
      },
      ...typography[variantLevel],
    };
  };
