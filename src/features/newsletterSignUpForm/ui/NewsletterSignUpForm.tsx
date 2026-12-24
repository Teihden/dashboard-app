import { useSubscribeNewsletterMutation } from "@shared/api";
import { Formik } from "formik";
import type { FC } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import type { INewsletterSignUpFormFormik } from "../config";
import { SESSION_STORAGE_KEY } from "../config";
import { getSessionStorageInitialValues, getValidationSchema } from "../lib";
import { NewsletterFields } from "./NewsletterFields";

/**
 * Renders the newsletter subscription form.
 *
 * @returns Newsletter sign-up form component.
 */
export const NewsletterSignUpForm: FC = () => {
  const [subscribeNewsletter] = useSubscribeNewsletterMutation();
  const { t: tCommon } = useTranslation("common");
  const { t: tFeatures } = useTranslation("features");
  const validationSchema = getValidationSchema({
    invalidEmail: tFeatures(($) => $.newsletter.invalidEmail),
    requiredEmail: tFeatures(($) => $.newsletter.requiredEmail),
  });

  return (
    <Formik<INewsletterSignUpFormFormik>
      initialValues={getSessionStorageInitialValues()}
      enableReinitialize={true}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm }) => {
        const formData = new FormData();
        formData.append("email", values.email);

        return await toast.promise(
          subscribeNewsletter(formData)
            .unwrap()
            .then((data) => {
              if (data.status === 200) {
                sessionStorage.removeItem(SESSION_STORAGE_KEY);
                resetForm();

                return data;
              } else {
                throw new Error("Newsletter subscription failed.", { cause: data });
              }
            })
            .catch((err: unknown) => {
              console.error("Network error", err);
              const data = typeof err === "object" && err !== null && "data" in err ? err.data : undefined;
              const networkMessage = tFeatures(($) => $.newsletter.networkError);
              const message = typeof data === "object" && data !== null && "message" in data ? data.message : networkMessage;
              throw new Error(typeof message === "string" ? message : "", { cause: err });
            }),
          {
            loading: tCommon(($) => $.loading),

            // An empty server message should still show the localized fallback.
            success: ({ message }) => {
              const hasMessage = !!message;
              return hasMessage ? message : tFeatures(($) => $.newsletter.success);
            },
            error: (err: unknown) => {
              return err instanceof Error && err.message.length > 0 ? err.message : tCommon(($) => $.errorOccurred);
            },
          },
        );
      }}
    >
      <NewsletterFields />
    </Formik>
  );
};
