import { bp } from "@app/styles";
import { LanguageToggler } from "@features/languageToggler";
import { ThemeToggler } from "@features/themeToggler";
import type { TAppRouteMatch } from "@shared/types";
import { Btn } from "@shared/ui/btn";
import type { FC } from "react";
import { useTranslation } from "react-i18next";
import { Link, useMatches } from "react-router";
import { useMediaQuery } from "styled-breakpoints/use-media-query";
import type { IHeaderProps } from "../config";
import { HeaderMenu } from "./HeaderMenu";
import { HeaderNav } from "./HeaderNav";
import * as S from "./styles";

/**
 * Renders the application header with logo, navigation, and feature toggles.
 *
 * @param props - Component props.
 * @param props.logo - Logo content rendered in the header.
 * @param props.pages - Navigation pages rendered in the header navigation.
 * @returns Header component.
 */
export const Header: FC<IHeaderProps> = (props) => {
  const { logo = null, pages = [] } = props;
  const { t } = useTranslation(["widgets"]);
  const isTabletUp = useMediaQuery(bp.up("tablet"));
  const isTabletDown = useMediaQuery(bp.down("tablet"));
  const matches = useMatches() as TAppRouteMatch[];
  const currentNavRouteId = [...matches].reverse().find((match) => match.handle?.showInMenu)?.id ?? null;

  return (
    <div css={S.getHeaderStyles}>
      <div css={S.getHeaderLeftInnerStyles}>
        {isTabletDown && <HeaderMenu pages={pages} />}
        {logo && (
          <Btn
            as={Link}
            variant={"blank"}
            isInline={true}
            to={"/"}
            title={t(($) => $.header.returnToMainPage)}
            isDisabled={currentNavRouteId === "MAIN"}
          >
            <div css={S.logoStyles}>{logo}</div>
          </Btn>
        )}
        {isTabletUp && <HeaderNav pages={pages} />}
      </div>
      <div css={S.getHeaderRightInnerStyles}>
        <LanguageToggler />
        <ThemeToggler />
      </div>
    </div>
  );
};
