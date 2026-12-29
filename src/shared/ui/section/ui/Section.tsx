import { Container } from "@shared/ui/container";
import type { TSection } from "../config";
import * as S from "./styles";

/**
 * Renders a layout section with optional header and footer slots.
 *
 * @param props - Component props.
 * @param props.className - Optional custom class name for the root section.
 * @param props.as - HTML element used for rendering. Defaults to section.
 * @param props.headerSlot - Content rendered inside the section header.
 * @param props.headerCss - Optional Emotion styles for the header slot wrapper.
 * @param props.headerTag - HTML tag used for the header wrapper.
 * @param props.footerSlot - Content rendered inside the section footer.
 * @param props.footerTag - HTML tag used for the footer wrapper.
 * @param props.withContainer - Whether the content is wrapped with Container.
 * @param props.children - Main section content.
 * @returns Section component.
 */
export const Section: TSection = (props) => {
  const {
    className,
    as: Tag = "section",
    headerSlot = null,
    headerCss = null,
    headerTag: HeaderTag = "header",
    footerSlot = null,
    footerTag: FooterTag = "footer",
    children = null,
    withContainer = true,
  } = props;

  const content = (
    <>
      {headerSlot && <HeaderTag css={[S.getHeaderStyles, headerCss]}>{headerSlot}</HeaderTag>}
      {children && <div css={S.getContentStyles}>{children}</div>}
      {footerSlot && <FooterTag css={S.footerStyles}>{footerSlot}</FooterTag>}
    </>
  );

  return (
    <Tag
      css={S.getSectionStyles}
      className={className}
    >
      {withContainer ? <Container>{content}</Container> : content}
    </Tag>
  );
};
