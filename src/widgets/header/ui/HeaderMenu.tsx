import { Stack } from "@bedrock-layout/primitives";
import { WithIndicator } from "@entities/withIndicator";
import type { IBurgerBtnRef } from "@features/burgerBtn";
import { BurgerBtn } from "@features/burgerBtn";
import type { TAppRouteMatch } from "@shared/types";
import { Accordion } from "@shared/ui/accordion";
import { Btn } from "@shared/ui/btn";
import { Overlay } from "@shared/ui/overlay";
import { Title } from "@shared/ui/title";
import type { FC } from "react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMatches } from "react-router";
import type { IHeaderMenuProps } from "../config";
import * as S from "./styles";

/**
 * Renders the mobile header menu with navigation links and overlay handling.
 *
 * @param props - Component props.
 * @param props.pages - Navigation pages available from the header.
 * @returns Header menu component.
 */
export const HeaderMenu: FC<IHeaderMenuProps> = (props) => {
  const { pages = [] } = props;
  const { t } = useTranslation(["widgets"]);
  const { t: tFeatures } = useTranslation(["features"]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const burgerBtnRef = useRef<IBurgerBtnRef | null>(null);
  const matches = useMatches() as TAppRouteMatch[];
  const currentNavRouteId = [...matches].reverse().find((match) => match.handle?.showInMenu)?.id ?? null;

  /**
   * Toggles the menu state and updates page scroll locking.
   */
  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    document.documentElement.classList.toggle("no-scroll");
  };

  /**
   * Closes the menu when the user clicks outside the menu panel.
   */
  const handleOverlayClick = () => {
    if (isMenuOpen) {
      toggleMenu();
      burgerBtnRef.current?.setIsBurgerBtnActive(false);
      burgerBtnRef.current?.ref.current?.focus();
    }
  };

  return (
    <div css={S.getHeaderMenuStyles}>
      <BurgerBtn
        ref={burgerBtnRef}
        onClickCb={() => {
          toggleMenu();
        }}
      />
      <Overlay
        css={S.getOverlayStyles({ isVisible: isMenuOpen })}
        isVisible={isMenuOpen}
        closeButton={{ label: tFeatures(($) => $.burgerBtn.closeMenu), onClick: handleOverlayClick }}
      >
        <div
          css={S.getHeaderInnerMenuStyles({ isMenuOpen })}
          inert={!isMenuOpen}
        >
          <Stack
            gap={"size9"}
            css={{ width: "100%" }}
          >
            <Accordion
              css={S.getAccordionStyles}
              btnProps={{
                text: (
                  <WithIndicator variant={"primary"}>
                    <Title
                      css={{ color: "inherit", transition: "inherit" }}
                      level={2}
                      variantLevel={4}
                    >
                      {t(($) => $.header.pages)}
                    </Title>
                  </WithIndicator>
                ),
              }}
            >
              <Stack gap={"size7"}>
                {pages.map(({ id, href, navLabelKey }) => (
                  <Btn
                    key={id}
                    variant={"blank"}
                    text={
                      <Title
                        css={{ color: "inherit", transition: "inherit" }}
                        as={"p"}
                        variantLevel={6}
                        marginBlock={0}
                      >
                        {t(navLabelKey)}
                      </Title>
                    }
                    href={href}
                    isInline={true}
                    isDisabled={id === currentNavRouteId}
                  />
                ))}
              </Stack>
            </Accordion>

            <Btn
              css={S.menuBtnStyles}
              variant={"blank"}
              text={
                <Title
                  css={{ color: "inherit", transition: "inherit" }}
                  as={"p"}
                  variantLevel={5}
                  marginBlock={0}
                >
                  {t(($) => $.header.contactUs)}
                </Title>
              }
              isInline={true}
            />

            <Btn
              css={S.menuBtnStyles}
              variant={"blank"}
              text={
                <Title
                  css={{ color: "inherit", transition: "inherit" }}
                  as={"p"}
                  variantLevel={5}
                  marginBlock={0}
                >
                  {t(($) => $.header.aboutUs)}
                </Title>
              }
              isInline={true}
            />
          </Stack>
        </div>
      </Overlay>
    </div>
  );
};
