import { Section } from "@shared/ui/section";
import { Title } from "@shared/ui/title";
import type { FC } from "react";
import { useTranslation } from "react-i18next";

/**
 * Renders the dashboard entry page.
 *
 * @returns Index page component.
 */
export const IndexPage: FC = () => {
  const { t } = useTranslation("pages");

  return (
    <Section>
      <Title>{t(($) => $.index.title)}</Title>
    </Section>
  );
};
