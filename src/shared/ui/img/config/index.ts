import type { FC, ImgHTMLAttributes } from "react";

export const EMPTY_SOURCES: Partial<HTMLSourceElement>[] = [];

export interface IImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  placeholder?: string;
  sources?: Partial<HTMLSourceElement>[];
}

export interface IStyledImgProps {
  src?: string | null;
  isLoaded?: boolean;
  isPlaceholder?: boolean;
}

export type TImg = FC<IImgProps>;
