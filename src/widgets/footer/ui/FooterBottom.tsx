import { InlineCluster } from "@bedrock-layout/primitives";
import { Btn } from "@shared/ui/btn";
import { Text } from "@shared/ui/text";
import type { FC } from "react";
import { useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import * as S from "./styles";

const getYear = () => new Date().getFullYear();
const subscribeToYear = (notify: () => void) => {
  window.addEventListener("focus", notify);
  return () => {
    window.removeEventListener("focus", notify);
  };
};

/**
 * Displays the bottom footer area with policy links and copyright text.
 *
 * @returns Footer bottom component.
 */
export const FooterBottom: FC = () => {
  const { t } = useTranslation(["widgets"]);
  const year = useSyncExternalStore(subscribeToYear, getYear, getYear);

  return (
    <S.BottomWrapper>
      <InlineCluster
        gap={"size3"}
        align={"center"}
      >
        <Btn
          variant={"blank"}
          href={"./"}
          text={t(($) => $.footer.privacyPolicy)}
          isInline={true}
        />
        <Btn
          variant={"blank"}
          href={"./"}
          text={t(($) => $.footer.termsAndConditions)}
          isInline={true}
        />
      </InlineCluster>

      <Text variant={"sm"}>{t(($) => $.footer.copyright, { year })}</Text>
    </S.BottomWrapper>
  );
};
