import type { IImgProps } from "@shared/ui/img";
import type { FC } from "react";
import type { Btn, HashTag, Img, LogoCarousel, LogoCarouselInner } from "../ui/styles";

export interface ILogoCarouselProps {
  items?: IImgProps[];
}

export interface ILogoCarousel extends FC<ILogoCarouselProps> {
  LogoCarousel: typeof LogoCarousel;
  LogoCarouselInner: typeof LogoCarouselInner;
  Img: typeof Img;
  Btn: typeof Btn;
  HashTag: typeof HashTag;
}
