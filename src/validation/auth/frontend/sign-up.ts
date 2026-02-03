import { z } from "zod";

/** Translation function type */
type TranslateFn = (key: string) => string;

/**
 * Create sign-up schema with translated messages
 * @param t - Translation function from useTranslation hook
 */
export function createSignUpSchema(t: TranslateFn) {
    return z
        .object({
            name: z
                .string()
                .min(2, t("validation.name.min"))
                .max(100, t("validation.name.max")),
            email: z.string().email(t("validation.email.invalid")),
            password: z
                .string()
                .min(8, t("validation.password.min"))
                .max(128, t("validation.password.max")),
            confirmPassword: z.string(),
        })
        .refine((data) => data.password === data.confirmPassword, {
            message: t("validation.confirmPassword.mismatch"),
            path: ["confirmPassword"],
        });
}

/**
 * Sign-up schema with default messages (for type inference)
 */
export const signUpSchema = createSignUpSchema((key) => key);

export type SignUpInput = z.infer<typeof signUpSchema>;
