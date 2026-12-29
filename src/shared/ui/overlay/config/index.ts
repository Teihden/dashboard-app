import type { CSSProperties, FC, PropsWithChildren } from "react";

export interface IOverlayProps extends PropsWithChildren {
  className?: string;
  isVisible?: boolean;
  background?: CSSProperties["background"] | null;
  opacity?: CSSProperties["opacity"] | null;
  backdropFilter?: CSSProperties["backdropFilter"] | null;
  closeButton?: { label: string; onClick: () => void };
}

export interface IStyledOverlayProps {
  isVisible?: IOverlayProps["isVisible"];
  background?: IOverlayProps["background"];
  opacity?: IOverlayProps["opacity"];
  backdropFilter?: IOverlayProps["backdropFilter"];
}

export type TOverlay = FC<IOverlayProps>;
