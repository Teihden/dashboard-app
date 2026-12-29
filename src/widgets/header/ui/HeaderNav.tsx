import { Stack } from "@bedrock-layout/primitives";
import IconChevronDown from "@shared/assets/images/icons/icon-chevron-down.svg?react";
import type { TAppRouteMatch } from "@shared/types";
import { Btn } from "@shared/ui/btn";
import { Title } from "@shared/ui/title";
import type { FC } from "react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useMatches } from "react-router";
import { Tooltip } from "react-tooltip";
import type { IHeaderNavProps } from "../config";
import * as S from "./styles";

/**
 * Renders the header navigation with a page list inside a tooltip.
 *
 * @param props - Component props.
 * @param props.pages - Navigation pages available from the header.
 * @returns Header navigation component.
 */
export const HeaderNav: FC<IHeaderNavProps> = (props) => {
  const { pages = [] } = props;
  const { t } = useTranslation(["widgets"]);
  const matches = useMatches() as TAppRouteMatch[];
  const currentNavRouteId = [...matches].reverse().find((match) => match.handle?.showInMenu)?.id ?? null;
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const tooltipId = useId();

  return (
    <div css={S.headerNavStyles}>
      <Btn
        css={S.getNavBtnStyles({ isTooltipOpen })}
        variant={"blank"}
        text={
          <Title
            css={{ color: "inherit", transition: "inherit" }}
            as={"p"}
            variantLevel={5}
            marginBlock={0}
          >
            {t(($) => $.header.pages)}
          </Title>
        }
        isInline={true}
        icon={<IconChevronDown />}
        iconSize={16}
        iconPosition={"right"}
        data-tooltip-id={tooltipId}
      />
      <Tooltip
        id={tooltipId}
        className={"custom-react-tooltip"}
        clickable={true}
        noArrow={true}
        place={"bottom-start"}
        offset={12}
        opacity={1}
        afterShow={() => {
          setIsTooltipOpen(true);
        }}
        afterHide={() => {
          setIsTooltipOpen(false);
        }}
      >
        <Stack gap={"size7"}>
          {pages.map(({ id, href, navLabelKey }) => (
            <Btn
              key={id}
              as={Link}
              to={href}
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
              isInline={true}
              isDisabled={id === currentNavRouteId}
            />
          ))}
        </Stack>
      </Tooltip>

      <Btn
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
    </div>
  );
};
