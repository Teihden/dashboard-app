import type { TBtnProps } from "@shared/ui/btn";
import type { ITitleProps } from "@shared/ui/title";
import type { FC, PropsWithChildren, ReactNode } from "react";
import type { CSSProp } from "styled-components";
import type { Accordion, Btn, Content, ContentWrapper, Header } from "../ui/styles";

export interface IAccordionProps extends PropsWithChildren {
  btnProps?: TBtnProps;
  titleProps?: ITitleProps;
  title?: ReactNode;
  isControlledOpen?: boolean;
  isActive?: boolean;
  css?: CSSProp;
}

export interface IStyledBtn {
  $isOpen?: boolean;
  $isBtnActive?: boolean;
}

export interface IStyledHeader {
  $isOpen?: boolean;
}

export interface IStyledContentWrapper {
  $isVisible?: boolean;
}

export interface IAccordion extends FC<IAccordionProps> {
  Accordion: typeof Accordion;
  Header: typeof Header;
  ContentWrapper: typeof ContentWrapper;
  Content: typeof Content;
  Btn: typeof Btn;
}
