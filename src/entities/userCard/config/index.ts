import type { TLanguage } from "@shared/types";
import type { IImgProps } from "@shared/ui/img";
import type { FC, ReactNode } from "react";

export interface IUserCardProps {
  className?: string;
  imgProps?: IImgProps;
  name?: ReactNode;
  timestamp?: number | null;
  language?: TLanguage;
}

export type TUserCard = FC<IUserCardProps>;
