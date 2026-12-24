import type { IMenuRoute } from "@shared/types";
import type { ReactNode } from "react";

export interface IHeaderProps {
  logo?: ReactNode;
  pages?: readonly IMenuRoute[];
}

export interface IStyledBtn {
  $isTooltipOpen?: boolean;
}

export interface IHeaderNavProps {
  pages?: IHeaderProps["pages"];
}

export interface IHeaderMenuProps {
  pages?: IHeaderProps["pages"];
}

export interface IHeaderInnerMenuProps {
  $isMenuOpen?: boolean;
}
