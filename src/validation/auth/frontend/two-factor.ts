import { z } from "zod";

/** Translation function type */
type TranslateFn = (key: string) => string;

/**
 * Create 2FA enable schema with translated messages
 */
export function createTwoFactorEnableSchema(t: TranslateFn) {
    return z.object({
        password: z.string().min(1, t("validation.password.required")),
    });
}

/**
 * Create 2FA verify schema with translated messages
 */
export function createTwoFactorVerifySchema(t: TranslateFn) {
    return z.object({
        code: z
            .string()
            .length(6, t("validation.twoFactor.codeLength"))
            .regex(/^\d+$/, t("validation.twoFactor.codeDigits")),
    });
}

/**
 * Create 2FA disable schema with translated messages
 */
export function createTwoFactorDisableSchema(t: TranslateFn) {
    return z.object({
        password: z.string().min(1, t("validation.password.required")),
    });
}

/**
 * Create 2FA backup code schema with translated messages
 */
export function createTwoFactorBackupCodeSchema(t: TranslateFn) {
    return z.object({
        code: z.string().min(1, t("validation.twoFactor.backupCodeRequired")),
    });
}

/**
 * Default schemas (for type inference)
 */
export const twoFactorEnableSchema = createTwoFactorEnableSchema((key) => key);
export const twoFactorVerifySchema = createTwoFactorVerifySchema((key) => key);
export const twoFactorDisableSchema = createTwoFactorDisableSchema((key) => key);
export const twoFactorBackupCodeSchema = createTwoFactorBackupCodeSchema((key) => key);

export type TwoFactorEnableInput = z.infer<typeof twoFactorEnableSchema>;
export type TwoFactorVerifyInput = z.infer<typeof twoFactorVerifySchema>;
export type TwoFactorDisableInput = z.infer<typeof twoFactorDisableSchema>;
export type TwoFactorBackupCodeInput = z.infer<typeof twoFactorBackupCodeSchema>;
