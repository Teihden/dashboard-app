import type { IBtn } from "@shared/ui/btn/config";
import * as S from "./styles";

/**
 * Renders the shared button component.
 *
 * @param props - Component props.
 * @param props.as - Optional element override used for rendering.
 * @param props.variant - Button visual variant.
 * @param props.size - Button size variant.
 * @param props.icon - Optional icon rendered inside the button.
 * @param props.iconPosition - Icon position relative to the text.
 * @param props.iconSize - Icon size in pixels.
 * @param props.text - Text content rendered inside the button.
 * @param props.children - Custom button content.
 * @param props.disabled - Native disabled state for button elements.
 * @param props.isActive - Whether the active visual state is applied.
 * @param props.isHover - Whether the hover visual state is applied.
 * @param props.isDisabled - Whether the disabled visual state is applied.
 * @param props.isRound - Whether the button should be rendered as round.
 * @param props.isSquare - Whether the button should be rendered as square.
 * @param props.isInline - Whether the button should look like inline text.
 * @param props.href - Link target used when rendering as an anchor.
 * @param props.target - Anchor target attribute.
 * @param props.rel - Anchor rel attribute.
 * @param props.ref - Forwarded ref for the rendered element.
 * @param props.style - Inline styles passed to the root element.
 * @returns Button component.
 */
export const Btn: IBtn = (props) => {
  const {
    variant = "primary",
    size = "sm",
    icon = null,
    iconPosition = "left",
    iconSize = 20,
    text = null,
    children = null,
    isActive = false,
    isHover = false,
    isDisabled = false,
    isRound = false,
    isSquare = false,
    isInline = false,
    ...elementProps
  } = props;
  const hasCustomContent = Boolean(children);
  const content = hasCustomContent
    ? children
    : (
        <>
          {icon && iconPosition === "left" && <S.Icon $fontSize={iconSize}>{icon}</S.Icon>}
          {text}
          {icon && iconPosition === "right" && <S.Icon $fontSize={iconSize}>{icon}</S.Icon>}
        </>
      );
  const visualProps = {
    $variant: variant,
    $size: size,
    $isHover: isHover,
    $isActive: isActive,
    $isDisabled: isDisabled,
    $isRound: isRound,
    $isSquare: isSquare,
    $isInline: isInline,
  };

  if ("to" in elementProps && elementProps.as) {
    return (
      <S.Btn
        {...elementProps}
        {...visualProps}
        as={elementProps.as}
        to={elementProps.to}
      >
        {content}
      </S.Btn>
    );
  }
  if ("href" in elementProps || "to" in elementProps) {
    return (
      <S.Btn
        {...elementProps}
        {...visualProps}
        as={"a"}
      >
        {content}
      </S.Btn>
    );
  }

  return (
    <S.Btn
      {...elementProps}
      {...visualProps}
      as={"button"}
      disabled={isDisabled || (elementProps.disabled ?? false)}
    >
      {content}
    </S.Btn>
  );
};

Btn.Btn = S.Btn;
Btn.Icon = S.Icon;
