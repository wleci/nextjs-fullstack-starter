"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Upload, Database, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import {
    exportDatabaseAsJson,
    getDatabaseStats,
    importDatabase,
    validateImportFile,
} from "@/lib/database/actions";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useTranslation } from "@/lib/i18n";

export default function DatabaseManagementPage() {
    const [stats, setStats] = useState<Record<string, number> | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);
    const [showClearDialog, setShowClearDialog] = useState(false);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [importStats, setImportStats] = useState<Record<string, number> | null>(null);
    const { t } = useTranslation();

    const loadStats = async () => {
        try {
            setLoading(true);
            const data = await getDatabaseStats();
            setStats(data);
        } catch (error) {
            setMessage({
                type: "error",
                text: error instanceof Error ? error.message : "Nie udało się pobrać statystyk",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        try {
            setLoading(true);
            setMessage(null);

            const jsonData = await exportDatabaseAsJson();
            const blob = new Blob([jsonData], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `database-export-${new Date().toISOString().split("T")[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            setMessage({
                type: "success",
                text: t("adminDatabase.export.success"),
            });
        } catch (error) {
            setMessage({
                type: "error",
                text: error instanceof Error ? error.message : "Nie udało się wyeksportować bazy danych",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setImportFile(file);
        setMessage(null);
        setImportStats(null);

        try {
            setLoading(true);
            const text = await file.text();
            const validation = await validateImportFile(text);

            if (validation.valid) {
                setImportStats(validation.stats || null);
                setMessage({
                    type: "info",
                    text: validation.message,
                });
            } else {
                setMessage({
                    type: "error",
                    text: validation.message,
                });
                setImportFile(null);
            }
        } catch (error) {
            setMessage({
                type: "error",
                text: t("adminDatabase.import.readFailed"),
            });
            setImportFile(null);
        } finally {
            setLoading(false);
        }
    };

    const handleImport = async (clearExisting: boolean) => {
        if (!importFile) return;

        try {
            setLoading(true);
            setMessage(null);

            const text = await importFile.text();
            const result = await importDatabase(text, clearExisting);

            if (result.success) {
                setMessage({
                    type: "success",
                    text: result.message,
                });
                setImportFile(null);
                setImportStats(null);
                await loadStats();
            }
        } catch (error) {
            setMessage({
                type: "error",
                text: error instanceof Error ? error.message : "Nie udało się zaimportować bazy danych",
            });
        } finally {
            setLoading(false);
            setShowClearDialog(false);
        }
    };

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">{t("adminDatabase.title")}</h1>
                <p className="text-muted-foreground">
                    {t("adminDatabase.description")}
                </p>
            </div>

            {message && (
                <div
                    className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${message.type === "success"
                        ? "bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100"
                        : message.type === "error"
                            ? "bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-100"
                            : "bg-blue-50 text-blue-900 dark:bg-blue-950 dark:text-blue-100"
                        }`}
                >
                    {message.type === "success" && <CheckCircle2 className="w-5 h-5 mt-0.5" />}
                    {message.type === "error" && <AlertTriangle className="w-5 h-5 mt-0.5" />}
                    {message.type === "info" && <Info className="w-5 h-5 mt-0.5" />}
                    <p>{message.text}</p>
                </div>
            )}

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Database className="w-5 h-5" />
                            {t("adminDatabase.stats.title")}
                        </CardTitle>
                        <CardDescription>
                            {t("adminDatabase.stats.description")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!stats ? (
                            <Button onClick={loadStats} disabled={loading}>
                                {loading ? t("adminDatabase.stats.loading") : t("adminDatabase.stats.showStats")}
                            </Button>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="p-4 bg-muted rounded-lg">
                                    <div className="text-2xl font-bold">{stats.users}</div>
                                    <div className="text-sm text-muted-foreground">{t("adminDatabase.stats.users")}</div>
                                </div>
                                <div className="p-4 bg-muted rounded-lg">
                                    <div className="text-2xl font-bold">{stats.sessions}</div>
                                    <div className="text-sm text-muted-foreground">{t("adminDatabase.stats.sessions")}</div>
                                </div>
                                <div className="p-4 bg-muted rounded-lg">
                                    <div className="text-2xl font-bold">{stats.accounts}</div>
                                    <div className="text-sm text-muted-foreground">{t("adminDatabase.stats.accounts")}</div>
                                </div>
                                <div className="p-4 bg-muted rounded-lg">
                                    <div className="text-2xl font-bold">{stats.blogPosts}</div>
                                    <div className="text-sm text-muted-foreground">{t("adminDatabase.stats.posts")}</div>
                                </div>
                                <div className="p-4 bg-muted rounded-lg">
                                    <div className="text-2xl font-bold">{stats.blogCategories}</div>
                                    <div className="text-sm text-muted-foreground">{t("adminDatabase.stats.categories")}</div>
                                </div>
                                <div className="p-4 bg-muted rounded-lg">
                                    <div className="text-2xl font-bold">{stats.verifications}</div>
                                    <div className="text-sm text-muted-foreground">{t("adminDatabase.stats.verifications")}</div>
                                </div>
                                <div className="p-4 bg-muted rounded-lg">
                                    <div className="text-2xl font-bold">{stats.twoFactors}</div>
                                    <div className="text-sm text-muted-foreground">{t("adminDatabase.stats.twoFactor")}</div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Download className="w-5 h-5" />
                            {t("adminDatabase.export.title")}
                        </CardTitle>
                        <CardDescription>
                            {t("adminDatabase.export.description")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleExport} disabled={loading}>
                            <Download className="w-4 h-4 mr-2" />
                            {loading ? t("adminDatabase.export.exporting") : t("adminDatabase.export.button")}
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Upload className="w-5 h-5" />
                            {t("adminDatabase.import.title")}
                        </CardTitle>
                        <CardDescription>
                            {t("adminDatabase.import.description")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <input
                                type="file"
                                accept=".json"
                                onChange={handleFileSelect}
                                disabled={loading}
                                className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                            />
                        </div>

                        {importStats && (
                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-semibold mb-2">{t("adminDatabase.import.fileContent")}</h4>
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div>{t("adminDatabase.stats.users")}: {importStats.users}</div>
                                    <div>{t("adminDatabase.stats.sessions")}: {importStats.sessions}</div>
                                    <div>{t("adminDatabase.stats.accounts")}: {importStats.accounts}</div>
                                    <div>{t("adminDatabase.stats.posts")}: {importStats.blogPosts}</div>
                                    <div>{t("adminDatabase.stats.categories")}: {importStats.blogCategories}</div>
                                    <div>{t("adminDatabase.stats.verifications")}: {importStats.verifications}</div>
                                    <div>{t("adminDatabase.stats.twoFactor")}: {importStats.twoFactors}</div>
                                </div>
                            </div>
                        )}

                        {importFile && (
                            <div className="flex gap-2">
                                <Button
                                    onClick={() => handleImport(false)}
                                    disabled={loading}
                                >
                                    <Upload className="w-4 h-4 mr-2" />
                                    {loading ? t("adminDatabase.import.importing") : t("adminDatabase.import.importAdd")}
                                </Button>
                                <Button
                                    onClick={() => setShowClearDialog(true)}
                                    disabled={loading}
                                    variant="destructive"
                                >
                                    <AlertTriangle className="w-4 h-4 mr-2" />
                                    {t("adminDatabase.import.importClear")}
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t("adminDatabase.clearDialog.title")}</AlertDialogTitle>
                        <AlertDialogDescription>
                            {t("adminDatabase.clearDialog.description")}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>{t("adminDatabase.clearDialog.cancel")}</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => handleImport(true)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {t("adminDatabase.clearDialog.confirm")}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
