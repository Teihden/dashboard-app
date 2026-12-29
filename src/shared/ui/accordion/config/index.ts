import type { TBtnProps } from "@shared/ui/btn";
import type { TTitleProps } from "@shared/ui/title";
import type { FC, PropsWithChildren, ReactNode } from "react";

export interface IAccordionProps extends PropsWithChildren {
  className?: string;
  btnProps?: TBtnProps;
  titleProps?: TTitleProps;
  title?: ReactNode;
  isControlledOpen?: boolean;
  isActive?: boolean;
}

export interface IStyledBtn {
  isOpen?: boolean;
  isBtnActive?: boolean;
}

export interface IStyledContentWrapper {
  isVisible?: boolean;
}

export type TAccordion = FC<IAccordionProps>;
