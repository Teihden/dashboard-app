import { useAppStore } from "@app/store/useAppStore";
import { Stack } from "@bedrock-layout/primitives";
import IconChevronDown from "@shared/assets/images/icons/icon-chevron-down.svg?react";
import { LANGUAGES } from "@shared/config/constants";
import type { TLanguage } from "@shared/types";
import { Btn } from "@shared/ui/btn";
import { Title } from "@shared/ui/title";
import type { FC } from "react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Tooltip } from "react-tooltip";
import type { ILanguageTogglerProps } from "../config";
import { LANGUAGE_LABELS } from "../config";
import * as S from "./styles";

/**
 * Renders the current language button and a tooltip with available languages.
 *
 * @param props - Component props.
 * @param props.variant - Visual variant of the main toggle button.
 * @returns Language toggler component.
 */
export const LanguageToggler: FC<ILanguageTogglerProps> = (props) => {
  const { variant = "blank" } = props;
  const { t } = useTranslation(["features"]);
  const language = useAppStore(({ language }) => language);
  const updateLanguage = useAppStore(({ updateLanguage }) => updateLanguage);
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const tooltipId = useId();

  /**
   * Updates the application language when a different option is selected.
   *
   * @param nextLanguage - Next language to activate.
   */
  const handleLanguageClick = (nextLanguage: TLanguage) => {
    if (nextLanguage === language) {
      return;
    }

    updateLanguage(nextLanguage);
  };

  return (
    <>
      <Btn
        css={S.getLanguageTogglerStyles({ isTooltipOpen })}
        variant={variant}
        text={
          <Title
            css={{ color: "inherit", transition: "inherit" }}
            as={"p"}
            variantLevel={5}
            marginBlock={0}
          >
            {LANGUAGE_LABELS[language]}
          </Title>
        }
        isInline={true}
        icon={<IconChevronDown />}
        iconSize={16}
        iconPosition={"right"}
        data-tooltip-id={tooltipId}
        aria-label={t(($) => $.languageToggler.currentLanguage, { language: LANGUAGE_LABELS[language] })}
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
        openEvents={{
          mouseover: true,
          focus: true,
          click: true,
        }}
      >
        <Stack gap={"size7"}>
          {LANGUAGES.map((mode) => (
            <Btn
              css={S.getLanguageTogglerStyles({})}
              key={mode}
              variant={"blank"}
              isInline={true}
              text={LANGUAGE_LABELS[mode]}
              isDisabled={mode === language}
              onClick={() => {
                handleLanguageClick(mode);
              }}
              aria-label={t(($) => $.languageToggler.setLanguage, { language: LANGUAGE_LABELS[mode] })}
            />
          ))}
        </Stack>
      </Tooltip>
    </>
  );
};
