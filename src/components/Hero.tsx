"use client";

import { Container } from "@/components/Container";
import { Button, WhatsAppIcon } from "@/components/Button";
import { BRAND } from "@/lib/config";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";

export function Hero() {
    const { lang } = useLanguage();
    const t = dictionary.hero;

    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
            {/* Blueprint grid background */}
            <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />

            {/* Gradient overlay */}
            <div
                className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background"
                aria-hidden="true"
            />

            <Container className="relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Text Content */}
                    <div className="max-w-2xl">
                        {/* Headline with intentional line breaks */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                            {t.headline[lang].split("\n").map((line, i) => (
                                <span key={i} className="block">
                                    {i === 0 ? (
                                        line
                                    ) : (
                                        <span className="text-accent">{line}</span>
                                    )}
                                </span>
                            ))}
                        </h1>

                        {/* Subheadline */}
                        <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
                            {t.subheadline[lang]}
                        </p>

                        {/* CTA Row */}
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button
                                variant="primary"
                                size="lg"
                                href={BRAND.whatsapp}
                                icon={<WhatsAppIcon className="w-5 h-5" />}
                            >
                                {t.cta.primary[lang]}
                            </Button>
                            <Button
                                variant="secondary"
                                size="lg"
                                href="#demo"
                            >
                                {t.cta.secondary[lang]}
                            </Button>
                        </div>

                        {/* Trust Line */}
                        <p className="mt-6 text-sm text-muted flex items-center gap-2">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
                            {t.trust[lang]}
                        </p>
                    </div>

                    {/* Signature Visual - Work Order Card */}
                    <div className="relative hidden lg:block">
                        <WorkOrderCard lang={lang} />
                    </div>
                </div>
            </Container>
        </section>
    );
}

// Signature Visual Element - Real-feeling Work Order Card
function WorkOrderCard({ lang }: { lang: "ar" | "en" }) {
    const isAr = lang === "ar";

    return (
        <div className="relative">
            {/* Floating decoration */}
            <div
                className="absolute -top-8 -right-8 w-32 h-32 bg-accent/5 rounded-full blur-3xl"
                aria-hidden="true"
            />

            {/* Main Card */}
            <div className="relative bg-card border border-border rounded-xl shadow-card overflow-hidden">
                {/* Card Header with scan line animation */}
                <div className="relative px-6 py-4 border-b border-border bg-muted/5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                                <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-semibold text-sm">{isAr ? "أمر عمل" : "Work Order"}</p>
                                <p className="text-xs text-muted">#WO-2024-0847</p>
                            </div>
                        </div>
                        <span className="px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                            {isAr ? "نشط" : "Active"}
                        </span>
                    </div>

                    {/* Animated scan line */}
                    <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
                        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent animate-scan-line" />
                    </div>
                </div>

                {/* Card Body */}
                <div className="px-6 py-5 space-y-4">
                    {/* Client Info */}
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-muted/10 flex items-center justify-center shrink-0 mt-0.5">
                            <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium">{isAr ? "محمد أحمد عبد الرحمن" : "Mohamed Ahmed"}</p>
                            <p className="text-xs text-muted">{isAr ? "مدينة نصر، القاهرة" : "Nasr City, Cairo"}</p>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-border" />

                    {/* Progress Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-xs text-muted mb-1">{isAr ? "الميزانية" : "Budget"}</p>
                            <p className="text-lg font-semibold">{isAr ? "٤٥,٠٠٠" : "45,000"} <span className="text-sm font-normal text-muted">{isAr ? "ج.م" : "EGP"}</span></p>
                        </div>
                        <div>
                            <p className="text-xs text-muted mb-1">{isAr ? "المصروف" : "Spent"}</p>
                            <p className="text-lg font-semibold">{isAr ? "٣٢,٥٠٠" : "32,500"} <span className="text-sm font-normal text-muted">{isAr ? "ج.م" : "EGP"}</span></p>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="text-muted">{isAr ? "التقدم" : "Progress"}</span>
                            <span className="font-medium">72%</span>
                        </div>
                        <div className="h-2 bg-muted/10 rounded-full overflow-hidden">
                            <div className="h-full w-[72%] bg-accent rounded-full transition-all duration-500" />
                        </div>
                    </div>

                    {/* Tasks Preview */}
                    <div className="pt-2">
                        <p className="text-xs text-muted mb-2">{isAr ? "المهام القادمة" : "Next Tasks"}</p>
                        <div className="space-y-2">
                            {[
                                isAr ? "تركيب السيراميك - الريسبشن" : "Install tiles - Reception",
                                isAr ? "دهانات - غرفة النوم ١" : "Painting - Bedroom 1",
                            ].map((task, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm">
                                    <div className="w-4 h-4 rounded border border-border" />
                                    <span>{task}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Background decoration cards */}
            <div
                className="absolute -z-10 top-4 -left-4 w-full h-full bg-card border border-border rounded-xl opacity-60"
                aria-hidden="true"
            />
            <div
                className="absolute -z-20 top-8 -left-8 w-full h-full bg-card border border-border rounded-xl opacity-30"
                aria-hidden="true"
            />
        </div>
    );
}
