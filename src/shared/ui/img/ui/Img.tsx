import imgStub2 from "@shared/assets/images/stubs/placeholder-2.png";
import { loadImage } from "@shared/utils";
import { useEffect, useState } from "react";
import type { TImg } from "../config";
import { EMPTY_SOURCES } from "../config";
import * as S from "./styles";

/**
 * Renders an image with optional <picture> sources and a fallback placeholder.
 *
 * @param props - Component props.
 * @param props.src - Primary image URL.
 * @param props.sources - Additional picture sources for responsive images.
 * @param props.placeholder - Fallback image shown when loading fails.
 * @param props.alt - Alternative text for the image.
 * @param props.rest - Additional props forwarded to the image element.
 * @returns Image component.
 */
export const Img: TImg = (props) => {
  const { src = "", sources = EMPTY_SOURCES, placeholder = imgStub2, alt = "Image", ...rest } = props;
  const [currentSrc, setCurrentSrc] = useState<null | string>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const imgSrc =
      sources.find(({ srcset = "", media = "" }) => {
        return Boolean(srcset && media && window.matchMedia(media).matches);
      })?.srcset ?? src;

    let isCancelled = false;

    const finishLoad = (loadedSrc: string) => {
      if (!isCancelled) {
        setCurrentSrc(loadedSrc);
        setIsLoaded(true);
      }
    };

    void loadImage(imgSrc).then(
      () => {
        finishLoad(imgSrc);
        return;
      },
      () => {
        finishLoad(placeholder);
      },
    );

    return () => {
      isCancelled = true;
    };
  }, [src, sources, placeholder]);

  const imgEl = (
    // biome-ignore lint/a11y/noNoninteractiveElementInteractions: Image error handling loads a fallback, not an interactive control.
    <img
      css={S.getImgStyles({ isLoaded, isPlaceholder: currentSrc === placeholder })}
      src={currentSrc ?? undefined}
      loading={"lazy"}
      decoding={"async"}
      alt={currentSrc ? alt : ""}
      onError={() => {
        setCurrentSrc(placeholder);
      }}
      {...rest}
    />
  );

  return sources.length > 0 ? (
    <picture css={S.pictureStyles}>
      {sources.map(({ srcset, media, type }) => (
        <source
          key={srcset}
          srcSet={srcset}
          media={media}
          type={type}
        />
      ))}
      {imgEl}
    </picture>
  ) : (
    imgEl
  );
};
