import type { FC, PropsWithChildren } from "react";

export interface IWithIndicatorProps extends PropsWithChildren {
  className?: string;
  variant?: "primary" | "secondary" | "tertiary";
}

export interface IStyledWithIndicatorProps {
  variant?: IWithIndicatorProps["variant"];
}

export type TWithIndicator = FC<IWithIndicatorProps>;
