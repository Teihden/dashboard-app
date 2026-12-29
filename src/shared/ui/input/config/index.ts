import type { defaultTheme } from "@app/styles";
import type { FC, InputHTMLAttributes } from "react";

type TInputSize = keyof typeof defaultTheme.input.sizes;

type TInputVariant = keyof typeof defaultTheme.input.variants;

export interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  as?: "input" | "textarea";
  componentSize?: TInputSize;
  variant?: TInputVariant;
  isHover?: boolean;
  isFocus?: boolean;
  isInvalid?: boolean;
  disabled?: boolean;
}

export interface IStyledInputProps {
  componentSize: TInputSize;
  variant: TInputVariant;
  isHover?: boolean;
  isFocus?: boolean;
  isInvalid?: boolean;
  disabled?: boolean;
}

export type TInput = FC<IInputProps>;
