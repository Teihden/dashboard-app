import type { defaultTheme } from "@app/styles";
import type { CSSProperties, FC, PropsWithChildren } from "react";
import type { Text } from "../ui/styles";

type TTextVariant = keyof typeof defaultTheme.text;

export interface ITextProps extends PropsWithChildren {
  className?: string;
  as?: "div" | "p" | "span";
  variant?: TTextVariant;
  align?: CSSProperties["textAlign"];
  marginBlock?: CSSProperties["marginBlock"] | null;
}

export interface IStyledTextProps {
  $variant: TTextVariant;
  $align?: ITextProps["align"];
  $marginBlock?: ITextProps["marginBlock"];
}

export interface IText extends FC<ITextProps> {
  Text: typeof Text;
}
