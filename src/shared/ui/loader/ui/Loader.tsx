import type { TLoaderComponent } from "../config";
import * as S from "./styles";

/**
 * Renders a loading indicator with an optional message.
 *
 * @param props - Component props.
 * @param props.className - Optional CSS class for the root element.
 * @param props.message - Optional loading message.
 * @param props.minHeight - Minimum height of the loader container.
 * @returns Loader component.
 */
export const Loader: TLoaderComponent = ({ className, message = "", minHeight }) => {
  return (
    <div
      css={S.getLoaderStyles({ minHeight })}
      className={className}
      role={"status"}
      aria-live={"polite"}
    >
      <div css={S.getLoaderWrapperStyles}>
        <div
          css={S.getLoaderSpinnerStyles}
          aria-hidden={true}
        >
          <div css={S.getLoaderSpinnerInnerStyles} />
        </div>
        {!!message && <p css={S.loaderMessageStyles}>{message}</p>}
      </div>
    </div>
  );
};
