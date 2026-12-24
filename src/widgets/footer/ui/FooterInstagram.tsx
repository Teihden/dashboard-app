import { Columns } from "@bedrock-layout/primitives";
import { WithIndicator } from "@entities/withIndicator";
import { Btn } from "@shared/ui/btn";
import { Img } from "@shared/ui/img";
import { Title } from "@shared/ui/title";
import type { FC } from "react";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "styled-breakpoints/use-media-query";
import { useTheme } from "styled-components";
import type { IFooterInstagramProps } from "../config";
import * as S from "./styles";

/**
 * Displays the footer Instagram links grid.
 *
 * @param props - Component props.
 * @param props.links - Instagram link items rendered in the grid.
 * @returns Footer Instagram component.
 */
export const FooterInstagram: FC<IFooterInstagramProps> = (props) => {
  const { links = [] } = props;
  const { t } = useTranslation(["widgets"]);
  const { up } = useTheme().bp;
  const isTabletUp = useMediaQuery(up("tablet"));

  return (
    isTabletUp && (
      <S.Wrapper>
        <WithIndicator variant={"primary"}>
          <Title
            level={2}
            variantLevel={4}
          >
            {t(($) => $.footer.followOnInstagram)}
          </Title>
        </WithIndicator>

        <Columns
          colCount={3}
          gap={"size8"}
        >
          {links.map(({ src }) => (
            <Btn
              key={src}
              variant={"blank"}
              text={""}
              href={"./"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              isInline={true}
            >
              <Img
                src={src}
                width={104}
                height={104}
                css={`
                height: auto;
                width: auto;
                aspect-ratio: 1;
              `}
              />
            </Btn>
          ))}
        </Columns>
      </S.Wrapper>
    )
  );
};
