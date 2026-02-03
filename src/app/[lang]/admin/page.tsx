import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, Mail, FileText, Shield, Activity, Database, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { env } from "@/lib/env";
import { MostViewedPosts } from "@/components/blog/most-viewed-posts";
import { getT } from "@/lib/i18n/server";

interface Props {
    params: Promise<{ lang: string }>;
}

export default async function AdminDashboard({ params }: Props) {
    const { lang } = await params;
    const t = await getT(lang);

    const features = [
        { name: t("admin.features.emailSystem"), enabled: env.NEXT_PUBLIC_ENABLE_EMAIL, icon: Mail, description: t("admin.features.emailSystemDesc") },
        { name: t("admin.features.newsletter"), enabled: env.NEXT_PUBLIC_ENABLE_NEWSLETTER, icon: FileText, description: t("admin.features.newsletterDesc") },
        { name: t("admin.features.blog"), enabled: env.NEXT_PUBLIC_ENABLE_BLOG, icon: FileText, description: t("admin.features.blogDesc") },
    ];

    const stats = [
        { title: t("admin.stats.totalUsers"), value: "0", description: t("admin.stats.registeredUsers"), icon: Users, color: "text-blue-600" },
        { title: t("admin.stats.systemStatus"), value: t("admin.stats.online"), description: t("admin.stats.allSystemsOperational"), icon: Activity, color: "text-green-600" },
        { title: t("admin.stats.database"), value: "SQLite", description: t("admin.stats.connectedAndReady"), icon: Database, color: "text-purple-600" },
        { title: t("admin.stats.performance"), value: t("admin.stats.optimal"), description: t("admin.stats.responseTime"), icon: Zap, color: "text-yellow-600" },
    ];

    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">{t("admin.dashboard.title")}</h1>
                <p className="text-muted-foreground">
                    {t("admin.dashboard.description")}
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            {t("admin.featureStatus.title")}
                        </CardTitle>
                        <CardDescription>
                            {t("admin.featureStatus.description")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {features.map((feature) => (
                            <div key={feature.name} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                    <feature.icon className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">{feature.name}</p>
                                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                                    </div>
                                </div>
                                <Badge variant={feature.enabled ? "default" : "secondary"}>
                                    {feature.enabled ? t("admin.featureStatus.enabled") : t("admin.featureStatus.disabled")}
                                </Badge>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5" />
                            {t("admin.quickActions.title")}
                        </CardTitle>
                        <CardDescription>
                            {t("admin.quickActions.description")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="grid gap-2">
                            <button className="flex items-center gap-2 p-3 text-left border rounded-lg hover:bg-muted/50 transition-colors">
                                <Users className="h-4 w-4" />
                                <div>
                                    <p className="font-medium">{t("admin.quickActions.manageUsers")}</p>
                                    <p className="text-sm text-muted-foreground">{t("admin.quickActions.manageUsersDesc")}</p>
                                </div>
                            </button>
                            {env.NEXT_PUBLIC_ENABLE_EMAIL && (
                                <button className="flex items-center gap-2 p-3 text-left border rounded-lg hover:bg-muted/50 transition-colors">
                                    <Mail className="h-4 w-4" />
                                    <div>
                                        <p className="font-medium">{t("admin.quickActions.testEmail")}</p>
                                        <p className="text-sm text-muted-foreground">{t("admin.quickActions.testEmailDesc")}</p>
                                    </div>
                                </button>
                            )}
                            {env.NEXT_PUBLIC_ENABLE_BLOG && (
                                <button className="flex items-center gap-2 p-3 text-left border rounded-lg hover:bg-muted/50 transition-colors">
                                    <FileText className="h-4 w-4" />
                                    <div>
                                        <p className="font-medium">{t("admin.quickActions.manageBlog")}</p>
                                        <p className="text-sm text-muted-foreground">{t("admin.quickActions.manageBlogDesc")}</p>
                                    </div>
                                </button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Most Viewed Posts */}
            {env.NEXT_PUBLIC_ENABLE_BLOG && (
                <MostViewedPosts locale={lang} limit={5} />
            )}
        </div>
    );
}
