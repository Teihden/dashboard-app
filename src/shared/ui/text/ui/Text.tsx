import type { TText } from "../config";
import * as S from "./styles";

/**
 * Renders styled text content.
 *
 * @param props - Component props.
 * @param props.className - Optional CSS class for the root element.
 * @param props.as - HTML element used for rendering.
 * @param props.variant - Text style variant.
 * @param props.align - Horizontal text alignment.
 * @param props.marginBlock - CSS margin-block value.
 * @param props.children - Nested text content.
 * @param props.rest - Additional props forwarded to the root element.
 * @returns Text component.
 */
export const Text: TText = (props) => {
  const { className, as: Tag = "p", variant = "md", align = "left", marginBlock = null, children = null, ...rest } = props;

  return (
    <Tag
      css={S.getTextStyles({
        variant,
        align,
        marginBlock,
      })}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
};
