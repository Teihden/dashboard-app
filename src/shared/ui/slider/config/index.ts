import type { FC, Key, ReactNode } from "react";
import type { Swiper as TSwiper } from "swiper";
import type { SwiperOptions } from "swiper/types";

export interface ISliderSlide {
  id: Key;
  content: ReactNode;
}

export interface ISliderProps {
  className?: string;
  swiperCfg?: TSwiper["params"];
  swiperThumbsCfg?: TSwiper["params"];
  slides?: ISliderSlide[] | null;
  thumbsSlides?: ISliderSlide[] | null;
  isLazyLoadingSlide?: boolean;
  isLazyLoadingThumbSlide?: boolean;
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

// Swiper exposes these properties as required in its types, but only installs
// optional modules when selected and deletes instance properties on destroy.
export type TSwiperRuntime = Omit<TSwiper, "autoplay" | "navigation" | "pagination" | "el"> &
  Partial<Pick<TSwiper, "autoplay" | "navigation" | "pagination" | "el">>;

export type TSlider = FC<ISliderProps>;
