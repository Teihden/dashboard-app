import type { Interpolation, Theme } from "@emotion/react";
import type { FC, PropsWithChildren, ReactNode } from "react";

export interface ISectionProps extends PropsWithChildren {
  className?: string;
  as?: "section" | "div";
  headerSlot?: ReactNode;
  headerCss?: Interpolation<Theme>;
  headerTag?: "div" | "header";
  contentSlot?: ReactNode;
  footerSlot?: ReactNode;
  footerTag?: "div" | "footer";
  withContainer?: boolean;
}

export type TSection = FC<ISectionProps>;
