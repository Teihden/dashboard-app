import { isEmpty, isArray } from "remeda";
import type { ISliderSlide } from "../config";

/**
 * Checks whether the provided `thumbsSlides` value is a non-empty array of slide descriptors.
 *
 * @param thumbsSlides - Value to check.
 * @returns `true` when `thumbsSlides` is a non-empty array, otherwise `false`.
 */
export const isUseThumbs = (thumbsSlides: ISliderSlide[] | null): thumbsSlides is ISliderSlide[] =>
  Boolean(thumbsSlides && isArray(thumbsSlides) && !isEmpty(thumbsSlides));
