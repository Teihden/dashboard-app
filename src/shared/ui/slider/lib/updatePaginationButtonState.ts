import type { Swiper } from "swiper";

/**
 * Updates pagination button ARIA state for the active slide.
 *
 * @param swiper - Swiper instance with rendered pagination bullets.
 */
export const updatePaginationButtonState = (swiper: Partial<Pick<Swiper, "pagination">>) => {
  const bullets = swiper.pagination?.bullets ?? [];

  bullets.forEach((bullet) => {
    bullet.setAttribute("aria-current", bullet.classList.contains("swiper-pagination-bullet-active") ? "true" : "false");
  });
};
