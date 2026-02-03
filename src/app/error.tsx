"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RefreshCw, Home, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale, useTranslation } from "@/lib/i18n";

type Props = {
    error: Error & { digest?: string };
    reset: () => void;
};

export default function Error({ error, reset }: Props) {
    const { locale } = useLocale();
    const { t } = useTranslation();

    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center text-center"
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="relative"
                >
                    <span className="text-[10rem] font-bold leading-none text-muted-foreground/20 sm:text-[14rem]">
                        500
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <AlertTriangle className="h-16 w-16 text-destructive sm:h-20 sm:w-20" />
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="mt-2 text-3xl font-bold sm:text-4xl"
                >
                    {t("errors.serverError")}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="mt-4 max-w-md text-lg text-muted-foreground"
                >
                    {t("errors.serverErrorDescription")}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    className="mt-8 flex gap-4"
                >
                    <Button variant="outline" onClick={reset}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        {t("common.tryAgain")}
                    </Button>
                    <Button asChild>
                        <Link href={`/${locale}`}>
                            <Home className="mr-2 h-4 w-4" />
                            {t("common.home")}
                        </Link>
                    </Button>
                </motion.div>
            </motion.div>
        </div>
    );
}
