import IconChevronRight from "@shared/assets/images/icons/icon-chevron-right.svg?react";
import { Btn } from "@shared/ui/btn";
import { Title } from "@shared/ui/title";
import type { TransitionEvent } from "react";
import { useEffect, useRef, useState } from "react";
import type { TAccordion } from "../config";
import * as S from "./styles";

/**
 * Renders a collapsible accordion section.
 *
 * @param props - Component props.
 * @param props.btnProps - Props passed to the accordion button.
 * @param props.titleProps - Props passed to the accordion title.
 * @param props.isControlledOpen - Whether the accordion starts opened.
 * @param props.isActive - Whether the accordion button uses the active state.
 * @param props.title - Accordion title text.
 * @param props.children - Content revealed when the accordion is open.
 * @param props.rest - Additional props passed to the root element.
 * @returns Accordion component markup.
 */
export const Accordion: TAccordion = (props) => {
  const { btnProps = {}, titleProps = {}, isControlledOpen = false, isActive = true, title = "AccordionHeader", children = null, ...rest } = props;
  const [previousControlledOpen, setPreviousControlledOpen] = useState(isControlledOpen);
  const [isOpen, setIsOpen] = useState(isControlledOpen);
  const [isVisible, setIsVisible] = useState(isControlledOpen);
  const [height, setHeight] = useState<string | number>(isControlledOpen ? "auto" : 0);
  const contentWrapperRef = useRef<HTMLDivElement>(null);

  if (previousControlledOpen !== isControlledOpen) {
    setPreviousControlledOpen(isControlledOpen);

    if (isControlledOpen !== isOpen) {
      setHeight(isControlledOpen ? "auto" : 0);
      setIsOpen(isControlledOpen);
      setIsVisible(isControlledOpen);
    }
  }

  /**
   * Toggles the accordion and measures the content before animating its height.
   */
  const handleHeaderClick = () => {
    const el = contentWrapperRef.current;
    const nextOpen = !isOpen;

    setIsOpen(nextOpen);
    if (el) {
      const isFullyOpen = nextOpen && el.clientHeight >= el.scrollHeight;
      setHeight(isFullyOpen ? "auto" : nextOpen ? el.scrollHeight : el.clientHeight);
      setIsVisible(isFullyOpen);
    }
  };

  /**
   * Finalizes the open state after the content height transition ends.
   *
   * @param event - Transition event from the content wrapper.
   */
  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (isOpen && event.target === event.currentTarget && event.propertyName === "height") {
      setHeight("auto");
      setIsVisible(true);
    }
  };

  useEffect(() => {
    if (isOpen || height === 0 || height === "auto") {
      return;
    }

    const timeout = setTimeout(() => {
      setHeight(0);
    }, 100);
    return () => {
      clearTimeout(timeout);
    };
  }, [height, isOpen]);

  return (
    <div
      css={S.getAccordionStyles}
      {...rest}
    >
      <div css={S.headerStyles}>
        <Btn
          css={S.getBtnStyles({ isOpen, isBtnActive: isActive })}
          variant={"blank"}
          icon={<IconChevronRight />}
          iconPosition={"right"}
          text={
            <Title
              css={{ color: "inherit", transition: "inherit" }}
              as={"p"}
              marginBlock={"0"}
              {...titleProps}
            >
              {title}
            </Title>
          }
          onClick={handleHeaderClick}
          isInline={true}
          {...btnProps}
        />
      </div>
      <div
        css={S.getContentWrapperStyles({ isVisible })}
        ref={contentWrapperRef}
        style={{ height }}
        onTransitionEnd={handleTransitionEnd}
      >
        <div css={S.contentStyles}>{children}</div>
      </div>
    </div>
  );
};
