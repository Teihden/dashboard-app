import PlayIcon from "@shared/assets/images/icons/icon-play.svg?react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { TVideo } from "../config";
import * as S from "./styles";

/**
 * Renders a custom video player with a play overlay button.
 *
 * @param props - Component props.
 * @param props.className - Optional CSS class for the wrapper.
 * @param props.poster - Poster image shown before playback starts.
 * @param props.sources - Video sources rendered inside the `<video>` element.
 * @param props.css - Custom CSS passed to the wrapper.
 * @param props.rest - Additional video element props.
 * @returns Video component.
 */
export const Video: TVideo = (props) => {
  const { className, poster = "", sources = [], onPlay, onPause, onEnded, ...rest } = props;
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { t } = useTranslation(["shared"]);

  /**
   * Toggles playback from the custom playback button.
   */
  const handleClick = () => {
    const video = videoRef.current ?? null;

    if (!video || video.controls) {
      return;
    }

    if (video.paused) {
      video.play().catch((error: unknown) => {
        console.error("Video playback error:", error);
        setIsPlaying(!video.paused);
      });
    } else {
      video.pause();
    }
    setIsPlaying(!video.paused);
  };

  return (
    <div
      css={S.getVideoWrapperStyles}
      className={className}
    >
      <video
        css={S.getVideoStyles}
        ref={videoRef}
        poster={poster}
        controls={false}
        autoPlay={false}
        loop={true}
        playsInline={true}
        muted={true}
        controlsList={"nodownload"}
        disablePictureInPicture={true}
        preload={"metadata"}
        onPlay={(event) => {
          setIsPlaying(true);
          onPlay?.(event);
        }}
        onPause={(event) => {
          setIsPlaying(false);
          onPause?.(event);
        }}
        onEnded={(event) => {
          setIsPlaying(false);
          onEnded?.(event);
        }}
        {...rest}
      >
        {sources.map(({ src, media, type }) => (
          <source
            key={src}
            src={src}
            media={media}
            type={type}
          />
        ))}
        {"Your browser does not support video playback."}
      </video>
      {!rest.controls && (
        <button
          css={S.getPlaybackButtonStyles}
          type={"button"}
          aria-label={isPlaying ? t(($) => $.video.pause) : t(($) => $.video.play)}
          onClick={handleClick}
        >
          <span
            css={S.getPlayBtnStyles({ isPlaying })}
            className={"video-play-btn"}
            aria-hidden={true}
          >
            <PlayIcon />
          </span>
        </button>
      )}
    </div>
  );
};
