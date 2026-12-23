import { useEffect } from "react";
import type { FC } from "react";
import { ErrorMessage, Field, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";
import { Input } from "@shared/ui/input";
import { Btn } from "@shared/ui/btn";
import IconMail from "@shared/assets/images/icons/icon-mail.svg?react";
import { SESSION_STORAGE_KEY } from "../config";
import type { INewsletterSignUpFormFormik } from "../config";
import * as S from "./styles";

/**
 * Renders the newsletter fields and persists the current Formik values.
 *
 * @returns Newsletter fields.
 */
export const NewsletterFields: FC = () => {
  const { touched, errors, values, isSubmitting } = useFormikContext<INewsletterSignUpFormFormik>();
  const { t: tFeatures } = useTranslation("features");
  useEffect(() => {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(values));
  }, [ values ]);

  return (
    <S.Form>
      <label
        className={"visually-hidden"}
        htmlFor={"email"}
      >
        {tFeatures(($) => $.newsletter.emailLabel)}
      </label>
      <Field
        id={"email"}
        name={"email"}
        type={"email"}
        variant={"secondary"}
        componentSize={"md"}
        placeholder={tFeatures(($) => $.newsletter.emailPlaceholder)}
        title={tFeatures(($) => $.newsletter.emailTitle)}
        autoComplete={"email"}
        as={Input}
        isInvalid={touched.email && errors.email}
      />
      <ErrorMessage
        name={"email"}
        component={S.ErrorMessage}
      />
      <Btn
        variant={"blank"}
        size={"md"}
        iconSize={24}
        icon={<IconMail />}
        isSquare={true}
        type={"submit"}
        disabled={isSubmitting || Object.keys(errors).length > 0}
        title={tFeatures(($) => $.newsletter.submitTitle)}
      />
    </S.Form>
  );
};
