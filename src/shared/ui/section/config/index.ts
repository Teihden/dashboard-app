import type { Container } from "@shared/ui/container";
import type { FC, PropsWithChildren, ReactNode } from "react";
import type { CSSProp } from "styled-components";
import type { Content, Footer, Header, Section } from "../ui/styles";

export interface ISectionProps extends PropsWithChildren {
  className?: string;
  as?: "section" | "div";
  headerSlot?: ReactNode;
  headerTag?: "div" | "header";
  contentSlot?: ReactNode;
  footerSlot?: ReactNode;
  footerTag?: "div" | "footer";
  withContainer?: boolean;
  css?: CSSProp;
}

export interface ISection extends FC<ISectionProps> {
  Section: typeof Section;
  Container: typeof Container.Container;
  Header: typeof Header;
  Content: typeof Content;
  Footer: typeof Footer;
}
