import type { TWithIndicator } from "../config";
import * as S from "./styles";

/**
 * Wraps content with a visual indicator style.
 *
 * @param props - Component props.
 * @param props.variant - Indicator visual variant.
 * @param props.children - Nested content rendered inside the wrapper.
 * @param props.rest - Additional props passed to the root element.
 * @returns Indicator wrapper component.
 */
export const WithIndicator: TWithIndicator = (props) => {
  const { variant = "primary", children = null, ...rest } = props;

  return (
    <div
      css={S.getWithIndicatorStyles({ variant })}
      {...rest}
    >
      {children}
    </div>
  );
};
