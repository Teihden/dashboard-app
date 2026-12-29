import type { FC, PropsWithChildren } from "react";

export interface IContainerProps extends PropsWithChildren {
  className?: string;
}

export type TContainer = FC<IContainerProps>;
