import type { INewsletterSignUpFormFormik } from "../config";
import { SESSION_STORAGE_KEY } from "../config";

const isStoredForm = (value: unknown): value is INewsletterSignUpFormFormik =>
  typeof value === "object" && value !== null && "email" in value && typeof value.email === "string";

/**
 * Reads the newsletter form initial values from `sessionStorage`.
 *
 * @returns Parsed stored values or the default value `{ email: "" }`.
 */
export const getSessionStorageInitialValues = (): INewsletterSignUpFormFormik => {
  try {
    const data = sessionStorage.getItem(SESSION_STORAGE_KEY);
    const values: unknown = data ? JSON.parse(data) : null;
    return isStoredForm(values) ? values : { email: "" };
  } catch {
    return { email: "" };
  }
};
