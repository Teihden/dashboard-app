import { WithIndicator } from "@entities/withIndicator";
import { Accordion } from "@shared/ui/accordion";
import { Text } from "@shared/ui/text";
import { Title } from "@shared/ui/title";
import type { FC } from "react";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "styled-breakpoints/use-media-query";
import { useTheme } from "styled-components";

/**
 * Displays the short about section in the footer.
 *
 * @returns Footer about component.
 */
export const FooterAbout: FC = () => {
  const { up } = useTheme().bp;
  const { t } = useTranslation(["widgets"]);
  const isMobileUp = useMediaQuery(up("mobile"));

  return (
    <div>
      <Accordion
        isControlledOpen={isMobileUp}
        isActive={!isMobileUp}
        btnProps={{
          text: (
            <WithIndicator variant={"primary"}>
              <Title
                level={2}
                variantLevel={4}
              >
                {t(($) => $.footer.aboutTitle)}
              </Title>
            </WithIndicator>
          ),
        }}
        css={`
          padding: 0;
        `}
      >
        <Text variant={"md"}>{t(($) => $.footer.aboutText)}</Text>
      </Accordion>
    </div>
  );
};
