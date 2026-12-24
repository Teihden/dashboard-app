import type { FC } from "react";
import type { IFooterInstagramProps } from "../config";
import * as S from "./styles";
import { Title } from "@shared/ui/title";
import { WithIndicator } from "@entities/withIndicator";
import { Columns } from "@bedrock-layout/primitives";
import { Img } from "@shared/ui/img";
import { Btn } from "@shared/ui/btn";
import { useTheme } from "styled-components";
import { useMediaQuery } from "styled-breakpoints/use-media-query";
import { useTranslation } from "react-i18next";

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
