import type { TLanguage } from "@shared/types";
import type { IImgProps } from "@shared/ui/img";
import type { FC, ReactNode } from "react";
import type { CSSProp } from "styled-components";
import type { Img, Name, Timestamp, UserCard } from "../ui/styles";

export interface IUserCardProps {
  className?: string;
  imgProps?: IImgProps;
  name?: ReactNode;
  timestamp?: number | null;
  language?: TLanguage;
  css?: CSSProp;
}

export interface IUserCard extends FC<IUserCardProps> {
  UserCard: typeof UserCard;
  Img: typeof Img;
  Name: typeof Name;
  Timestamp: typeof Timestamp;
}
