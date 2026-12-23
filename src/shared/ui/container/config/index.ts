import type { FC, PropsWithChildren } from "react";
import type { Container } from "../ui/styles.ts";

export type { PropsWithChildren as IContainerProps } from "react";

export interface IContainer extends FC<PropsWithChildren> {
  Container: typeof Container;
}
