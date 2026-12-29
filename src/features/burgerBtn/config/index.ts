import type { Dispatch, RefObject, SetStateAction } from "react";

export interface IBurgerBtnRef {
  ref: RefObject<HTMLButtonElement | null>;
  isBurgerBtnActive: boolean;
  setIsBurgerBtnActive: Dispatch<SetStateAction<boolean>>;
}

export interface IBurgerBtnProps {
  ref?: RefObject<IBurgerBtnRef | null>;
  onClickCb?: () => void;
}

export interface IStyledBurgerBtnProps {
  isBurgerBtnActive?: boolean;
}
