import { z } from "zod";

/** Translation function type */
type TranslateFn = (key: string) => string;

/**
 * Create change email schema with translated messages
 * @param t - Translation function from useTranslation hook
 */
export function createChangeEmailSchema(t: TranslateFn) {
    return z.object({
        newEmail: z.string().email(t("validation.email.invalid")),
    });
}

/**
 * Change email schema (for type inference)
 */
export const changeEmailSchema = createChangeEmailSchema((key) => key);

export type ChangeEmailInput = z.infer<typeof changeEmailSchema>;
