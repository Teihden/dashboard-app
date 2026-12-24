import "swiper/swiper-bundle.css" with { type: "css" };
import { css } from "styled-components";

export const swiperStyles = css`
  :root {
    --swiper-theme-color: ${({ theme }) => theme.palette.primary["100"]};
  }

  @keyframes swiper-preloader-spin {
    0% {
      transform: translate(-50%, -50%) rotate(0deg);
    }

    100% {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }

  .swiper-lazy-preloader {
    --swiper-preloader-width: auto;
    --swiper-preloader-max-height: 5.25rem;
    --swiper-preloader-min-height: 3rem;
    --swiper-preloader-height: 16%;
    --swiper-preloader-margin-top: 0;
    --swiper-preloader-margin-left: 0;
    --swiper-preloader-z-index: 10;
    --swiper-preloader-aspect-ratio: 1;
    --swiper-preloader-transform: translate(-50%, -50%);

    z-index: var(--swiper-preloader-z-index);
    transform: var(--swiper-preloader-transform);
    aspect-ratio: var(--swiper-preloader-aspect-ratio);
    width: var(--swiper-preloader-width);
    height: var(--swiper-preloader-height);
    min-height: var(--swiper-preloader-min-height);
    max-height: var(--swiper-preloader-max-height);
    margin-top: var(--swiper-preloader-margin-top);
    margin-left: var(--swiper-preloader-margin-left);
  }

  .swiper-lazy-preloader-white {
    --swiper-preloader-color: ${({ theme }) => theme.palette.white["100"]};
  }

  .swiper-lazy-preloader-black {
    --swiper-preloader-color: ${({ theme }) => theme.palette.black["100"]};
  }

  .swiper-pagination-bullets {
    --swiper-pagination-top: auto;
    --swiper-pagination-bottom: 0;
  }

  .swiper-pagination-bullet {
    --swiper-pagination-bullet-display: block;
    --swiper-pagination-bullet-position: relative;
    --swiper-pagination-bullet-width: 1.25rem;
    --swiper-pagination-bullet-height: 1.25rem;
    --swiper-pagination-bullet-border-radius: 50%;
    --swiper-pagination-bullet-overflow: visible;

    --swiper-pagination-color: ${({ theme }) => theme.palette.white["100"]};
    --swiper-pagination-bullet-inactive-color: ${({ theme }) => theme.palette.white["50"]};
    --swiper-pagination-bullet-horizontal-gap: 0;
    --swiper-pagination-bullet-inactive-opacity: 1;
    --swiper-pagination-bullet-outline: ${({ theme }) => theme.default.outline};
    --swiper-pagination-bullet-outline-offset: 0.25rem;

    position: var(--swiper-pagination-bullet-position);
    overflow: var(--swiper-pagination-bullet-overflow);
    display: var(--swiper-pagination-bullet-display);
    background-color: var(--swiper-pagination-bullet-inactive-color);

    &::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
      width: 100%;
      height: 2rem;
    }

    &-active {
      --swiper-pagination-bullet-width: 3.25rem;
      --swiper-pagination-bullet-border-radius: 6.25rem;
      --swiper-pagination-bullet-overflow: hidden;

      &::before {
        content: "";
        position: relative;
        left: 0;
        display: block;
        width: calc(var(--swiper-pagination-bullet-width) * (1 - var(--swiper-autoplay-progress, 0)));
        height: inherit;
        border-radius: var(--swiper-pagination-bullet-border-radius);
        background: var(--swiper-pagination-color);
      }
    }

    &:focus-visible {
      outline: var(--swiper-pagination-bullet-outline);
      outline-offset: var(--swiper-pagination-bullet-outline-offset);
    }
  }
`;
