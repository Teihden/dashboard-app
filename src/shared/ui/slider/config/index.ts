import type { FC, Key, ReactNode } from "react";
import type { CSSProp } from "styled-components";
import type Swiper from "swiper";
import type { SwiperOptions } from "swiper/types";
import type { Container, Navigation, NavigationBtn, NavigationItem, Pagination, Slide, Slider, SlideWrapper } from "../ui/styles";

export interface ISliderSlide {
  id: Key;
  content: ReactNode;
}

export interface ISliderProps {
  className?: string;
  swiperCfg?: Swiper["params"];
  swiperThumbsCfg?: Swiper["params"];
  slides?: ISliderSlide[] | null;
  thumbsSlides?: ISliderSlide[] | null;
  isLazyLoadingSlide?: boolean;
  isLazyLoadingThumbSlide?: boolean;
  css?: CSSProp;
}

const defaultCfg: SwiperOptions = {
  slidesPerView: "auto",
  spaceBetween: 16,
  loop: false,
  watchSlidesProgress: false,
  resizeObserver: true,
  updateOnWindowResize: true,
  followFinger: true,
  preventInteractionOnTransition: true,
  preventClicks: true,
  roundLengths: true,
  touchRatio: 1,
  uniqueNavElements: true,
  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },
  mousewheel: {
    enabled: true,
    forceToAxis: true,
  },
};

const defaultThumbsCfg: SwiperOptions = {
  slidesPerView: "auto",
  spaceBetween: 16,
  loop: false,
  watchSlidesProgress: true,
  watchOverflow: true,
  resizeObserver: true,
  updateOnWindowResize: true,
  followFinger: true,
  preventInteractionOnTransition: true,
  preventClicks: true,
  roundLengths: true,
  touchRatio: 1,
  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },
  mousewheel: {
    enabled: true,
    forceToAxis: true,
  },
};

export const cfgs = {
  defaultCfg,
  defaultThumbsCfg,
};

export interface ISlider extends FC<ISliderProps> {
  Slider: typeof Slider;
  Container: typeof Container;
  Slide: typeof Slide;
  SlideWrapper: typeof SlideWrapper;
  Navigation: typeof Navigation;
  NavigationItem: typeof NavigationItem;
  NavigationBtn: typeof NavigationBtn;
  Pagination: typeof Pagination;
}
