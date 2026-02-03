import { z } from "zod";

/** Translation function type */
type TranslateFn = (key: string) => string;

/**
 * Create delete account schema with translated messages
 * @param t - Translation function from useTranslation hook
 */
export function createDeleteAccountSchema(t: TranslateFn) {
    return z.object({
        password: z.string().min(1, t("validation.password.required")),
        confirmation: z
            .string()
            .refine((val) => val === "DELETE", {
                message: t("dashboard.profile.delete.confirmLabel"),
            }),
    });
}

/**
 * Delete account schema (for type inference)
 */
export const deleteAccountSchema = createDeleteAccountSchema((key) => key);

export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;
