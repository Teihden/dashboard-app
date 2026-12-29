import type { Theme } from "@emotion/react";
import type { CSSProperties, FC, HTMLAttributes } from "react";

type TTitleVariantProps =
  { variant?: "title"; variantLevel?: keyof Theme["title"] } | { variant: "subTitle"; variantLevel?: keyof Theme["subTitle"] };

export type TStyledTitleProps = TTitleVariantProps & {
  marginBlock?: CSSProperties["marginBlock"] | null;
};

export type TTitleProps = HTMLAttributes<HTMLElement> &
  TStyledTitleProps & {
    as?: "div" | "span" | "p";
    level?: 1 | 2 | 3 | 4 | 5 | 6;
  };

export interface IResolvedTitleStyleProps {
  variant: NonNullable<TStyledTitleProps["variant"]>;
  variantLevel: NonNullable<TStyledTitleProps["variantLevel"]>;
  marginBlock: TStyledTitleProps["marginBlock"];
}

export type TTitle = FC<TTitleProps>;
