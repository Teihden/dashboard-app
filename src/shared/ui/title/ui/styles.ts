import styled, { css } from "styled-components";
import type { DefaultTheme } from "styled-components";
import type { IStyledTitleProps, ITitleProps } from "../config";

/**
 * Returns variant styles from the active theme.
 *
 * @param theme - Theme object containing title style definitions.
 * @param $variant - Style category name, for example `"title"`.
 * @param $variantLevel - Variant level inside the selected category.
 * @returns CSS styles matching the provided variant settings.
 */
export const getVariantStyles = (
  theme: DefaultTheme,
  $variant: ITitleProps["variant"] = "title",
  $variantLevel = 1,
) => {
  const variantSet = Object.hasOwn(theme, $variant)
    ? theme[$variant]
    : theme.title;

  const style = Object.hasOwn(variantSet, $variantLevel)
    ? variantSet[$variantLevel as keyof typeof variantSet]
    : variantSet[1];

  return css`
    font-size: ${style?.fontSize};
    font-weight: ${style?.fontWeight};
    line-height: ${style?.lineHeight};
  `;
};

export const Title = styled.h1<IStyledTitleProps>`
  color: ${({ theme }) => theme.mode === "light" ? theme.palette.dark["100"] : theme.palette.white["100"]};

  &:not(:last-child) {
    margin-block: ${({ theme, $marginBlock }) => $marginBlock ?? theme.default.marginBlock};
  }

  ${({ theme, $variant = "title", $variantLevel = 1 }) =>
    getVariantStyles(theme, $variant, $variantLevel)}
`;
