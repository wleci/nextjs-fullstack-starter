import { z } from "zod";

/** Translation function type */
type TranslateFn = (key: string) => string;

/**
 * Create update profile schema with translated messages
 * @param t - Translation function from useTranslation hook
 */
export function createUpdateProfileSchema(t: TranslateFn) {
    return z.object({
        name: z
            .string()
            .min(2, t("validation.name.min"))
            .max(100, t("validation.name.max"))
            .optional(),
        image: z.string().url(t("validation.image.invalid")).optional().nullable(),
    });
}

/**
 * Update profile schema (for type inference)
 */
export const updateProfileSchema = createUpdateProfileSchema((key) => key);

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
