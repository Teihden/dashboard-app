import type { TContainer } from "../config";
import * as S from "./styles";

/**
 * Renders the shared layout container.
 *
 * @param props - Component props.
 * @param props.children - Content rendered inside the container.
 * @returns Container component.
 */
export const Container: TContainer = (props) => {
  const { children = null, className } = props;

  return (
    <div
      css={S.getContainerStyles}
      className={className}
    >
      {children}
    </div>
  );
};
