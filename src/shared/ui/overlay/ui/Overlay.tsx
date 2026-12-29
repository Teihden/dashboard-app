import type { TOverlay } from "@shared/ui/overlay/config";
import * as S from "./styles";

/**
 * Renders an overlay layer over the current screen content.
 *
 * @param props - Component props.
 * @param props.isVisible - Whether the overlay is visible.
 * @param props.background - Optional overlay background value.
 * @param props.opacity - Optional overlay opacity.
 * @param props.backdropFilter - Optional backdrop filter value.
 * @param props.closeButton - Optional accessible backdrop dismissal.
 * @returns Overlay component.
 */
export const Overlay: TOverlay = (props) => {
  const { isVisible = true, background = null, opacity = null, backdropFilter = null, closeButton = null, children = null, ...rest } = props;

  return (
    <div
      css={S.getOverlayStyles({ isVisible, background, opacity, backdropFilter })}
      {...rest}
    >
      {closeButton && (
        <button
          css={S.getCloseButtonStyles}
          type={"button"}
          aria-label={closeButton.label}
          disabled={!isVisible}
          onClick={closeButton.onClick}
        />
      )}
      {children}
    </div>
  );
};
