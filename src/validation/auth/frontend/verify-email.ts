import { z } from "zod";

/** Translation function type */
type TranslateFn = (key: string) => string;

/**
 * Create verify email schema with translated messages
 * @param t - Translation function from useTranslation hook
 */
export function createVerifyEmailSchema(t: TranslateFn) {
    return z.object({
        email: z.string().email(t("validation.email.invalid")),
    });
}

/**
 * Verify email schema (for type inference)
 */
export const verifyEmailSchema = createVerifyEmailSchema((key) => key);

export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
