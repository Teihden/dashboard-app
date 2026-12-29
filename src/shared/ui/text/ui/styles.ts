import type { CSSObject, Theme } from "@emotion/react";
import type { IStyledTextProps } from "../config";

export const getTextStyles =
  ({ variant, align, marginBlock }: IStyledTextProps) =>
  (theme: Theme): CSSObject => ({
    fontSize: theme.text[variant].fontSize,
    fontWeight: theme.text[variant].fontWeight,
    lineHeight: theme.text[variant].lineHeight,
    color: theme.default.color,
    textAlign: align ?? "left",
    "&:not(:last-child)": {
      marginBlock: marginBlock ?? theme.default.marginBlock,
    },
  });
