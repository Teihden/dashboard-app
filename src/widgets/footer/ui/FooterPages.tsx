import { WithIndicator } from "@entities/withIndicator";
import type { TAppRouteMatch } from "@shared/types";
import { Btn } from "@shared/ui/btn";
import { Title } from "@shared/ui/title";
import type { IFooterPagesProps } from "@widgets/footer/config";
import type { FC } from "react";
import { useTranslation } from "react-i18next";
import { Link, useMatches } from "react-router";
import * as S from "./styles";

/**
 * Displays the list of footer navigation pages.
 *
 * @param props - Component props.
 * @param props.pages - Footer navigation pages.
 * @returns Footer pages component.
 */
export const FooterPages: FC<IFooterPagesProps> = (props) => {
  const { pages = [] } = props;
  const { t } = useTranslation(["widgets"]);
  const matches = useMatches() as TAppRouteMatch[];
  const currentNavRouteId = [...matches].reverse().find((match) => match.handle?.showInMenu)?.id ?? null;

  return (
    <S.Wrapper>
      <WithIndicator variant={"primary"}>
        <Title
          level={2}
          variantLevel={4}
        >
          {t(($) => $.footer.pages)}
        </Title>
      </WithIndicator>

      <S.PageLinks gap={"size7"}>
        {pages.map(({ id, href, navLabelKey }) => (
          <Btn
            key={id}
            as={Link}
            variant={"blank"}
            text={t(navLabelKey)}
            to={href}
            isInline={true}
            isDisabled={id === currentNavRouteId}
          />
        ))}
      </S.PageLinks>
    </S.Wrapper>
  );
};
