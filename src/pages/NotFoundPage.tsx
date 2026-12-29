import type { CSSObject, Theme } from "@emotion/react";
import { Section } from "@shared/ui/section";
import { Text } from "@shared/ui/text";
import { Title } from "@shared/ui/title";
import type { FC } from "react";
import { useTranslation } from "react-i18next";

const getSectionStyles = (theme: Theme): CSSObject => ({
  paddingBlock: "20rem",
  [theme.bp.down("tablet")]: { paddingBlock: "7rem 4rem" },
  [theme.bp.down("mobile")]: { paddingBlock: "16rem" },
});

const getHeaderStyles = (theme: Theme): CSSObject => ({
  "&:not(:last-child)": {
    marginBlock: "0 4rem",
    [theme.bp.down("tablet")]: { marginBlock: "0 3rem" },
    [theme.bp.down("mobile")]: { marginBlock: "0 4rem" },
  },
});

const getTitleStyles = (theme: Theme): CSSObject => ({
  fontSize: "24rem",
  fontWeight: 500,
  lineHeight: 1.2,
  color: theme.palette.secondary["100"],
  textAlign: "center",
  textShadow: theme.palette.shadow["1"],
  [theme.bp.down("mobile")]: { fontSize: "20.25rem" },
});

/**
 * Displays the page shown when a route cannot be found.
 *
 * @returns Not found page component.
 */
export const NotFoundPage: FC = () => {
  const { t } = useTranslation(["pages"]);

  return (
    <Section
      css={getSectionStyles}
      headerCss={getHeaderStyles}
      headerSlot={
        <Title
          css={getTitleStyles}
          level={1}
        >
          {t(($) => $.notFound.title)}
        </Title>
      }
    >
      <Text
        variant={"lg"}
        align={"center"}
      >
        {t(($) => $.notFound.description)}
      </Text>
    </Section>
  );
};
