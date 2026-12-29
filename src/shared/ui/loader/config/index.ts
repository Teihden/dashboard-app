import type { CSSProperties, FC, ReactNode } from "react";

interface ILoader {
  className?: string;
  message?: ReactNode;
  minHeight?: CSSProperties["minHeight"];
}

interface IStyledLoaderProps {
  minHeight?: ILoader["minHeight"];
}

type TLoaderComponent = FC<ILoader>;

export type { ILoader, IStyledLoaderProps, TLoaderComponent };
