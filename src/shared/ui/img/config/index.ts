import type { FC, ImgHTMLAttributes } from "react";
import type { Img, Picture } from "../ui/styles";

export const EMPTY_SOURCES: Partial<HTMLSourceElement>[] = [];

export interface IImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  placeholder?: string;
  sources?: Partial<HTMLSourceElement>[];
}

export interface IStyledImgProps {
  src?: string | null;
  $isLoaded?: boolean;
  $isPlaceholder?: boolean;
}

export interface IImg extends FC<IImgProps> {
  Img: typeof Img;
  Picture: typeof Picture;
}
