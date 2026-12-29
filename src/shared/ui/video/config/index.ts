import type { FC, VideoHTMLAttributes } from "react";

export interface IVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  poster?: string;
  sources?: Partial<HTMLSourceElement>[];
}

export type TVideo = FC<IVideoProps>;

export interface IStyledPlayBtn {
  isPlaying?: boolean;
}
