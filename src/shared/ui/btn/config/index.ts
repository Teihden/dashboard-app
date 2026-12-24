import type { defaultTheme } from "@app/styles";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, FC, PropsWithChildren, ReactNode, Ref } from "react";
import type { Link } from "react-router";
import type { Btn, Icon } from "../ui/styles";

type TBtnSize = keyof typeof defaultTheme.btn.sizes;
type TBtnVariant = keyof typeof defaultTheme.btn.variants;

export interface ICommonBtnProps extends PropsWithChildren {
  variant?: TBtnVariant;
  size?: TBtnSize;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  iconSize?: number;
  text?: ReactNode;
  isActive?: boolean;
  isHover?: boolean;
  isDisabled?: boolean;
  isRound?: boolean;
  isSquare?: boolean;
  isInline?: boolean;
}

export type TButtonProps = ICommonBtnProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: null;
    hrefLang?: never;
    download?: never;
    target?: never;
    rel?: never;
    ref?: Ref<HTMLButtonElement>;
  };

export type TAnchorProps = ICommonBtnProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    disabled?: never;
    type?: never;
    ref?: Ref<HTMLAnchorElement>;
  } & ({ as?: null; href: string; to?: string } | { as?: typeof Link | null; to: string });

export type TBtnProps = TButtonProps | TAnchorProps;

export interface IStyledBtnProps {
  $size: TBtnSize;
  $variant: TBtnVariant;
  $isActive?: boolean;
  $isHover?: boolean;
  $isDisabled?: boolean;
  $isRound?: boolean;
  $isSquare?: boolean;
  $isInline?: boolean;
}

export interface IStyledIconProps {
  $fontSize: number;
}

export interface IBtn extends FC<TBtnProps> {
  Btn: typeof Btn;
  Icon: typeof Icon;
}
