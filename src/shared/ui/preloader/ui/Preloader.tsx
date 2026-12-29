import { defaultTheme } from "@app/styles";
import ProgressBarModule from "@ramonak/react-progress-bar";
import { Overlay } from "@shared/ui/overlay";
import { useEffect, useState } from "react";
import type { TPreloader } from "../config";
import { isPreloaderShown, usePageLoadProgress } from "../lib";
import * as S from "./styles";

// Normalize the CommonJS default export in Vite development and production.
const ProgressBar = (ProgressBarModule as unknown as { default?: typeof ProgressBarModule }).default ?? ProgressBarModule;

/**
 * Renders the startup preloader with optional logo and progress bar.
 *
 * @param props - Component props.
 * @param props.logo - Optional logo rendered above the progress bar.
 * @returns Preloader component.
 */
export const Preloader: TPreloader = (props) => {
  const { logo = null, className } = props;

  const progress = usePageLoadProgress();
  const [isVisible, setIsVisible] = useState(() => !isPreloaderShown());

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsVisible(false);
      }, 300);
      return () => {
        clearTimeout(timeout);
      };
    }

    return;
  }, [progress]);

  return (
    <Overlay isVisible={isVisible}>
      <div
        css={S.getPreloaderStyles}
        className={className}
      >
        {logo && <div css={S.logoStyles}>{logo}</div>}
        <ProgressBar
          className={"progress-bar"}
          completed={progress}
          maxCompleted={100}
          bgColor={defaultTheme.palette.secondary["100"]}
          baseBgColor={defaultTheme.palette.gray["100"]}
          borderRadius={"50px"}
          height={"15px"}
          width={"100%"}
          isLabelVisible={false}
          transitionDuration={"0.2s"}
        />
      </div>
    </Overlay>
  );
};
