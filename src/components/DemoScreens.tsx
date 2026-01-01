"use client";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";

export function DemoScreens() {
    const { lang } = useLanguage();
    const t = dictionary.demo;
    const isAr = lang === "ar";

    return (
        <Section id="demo">
            <Container>
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold">
                        {t.title[lang]}
                    </h2>
                </div>

                {/* Mock Screens Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Job Card Screen */}
                    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-card">
                        {/* Phone Status Bar */}
                        <div className="flex items-center justify-between px-4 py-2 bg-muted/5 border-b border-border text-xs text-muted">
                            <span>{isAr ? "٩:٤١" : "9:41"}</span>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 18c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6zM1 10h2c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1H1c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1zm4.5 0H7c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1H5.5c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1z" />
                                </svg>
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
                                </svg>
                            </div>
                        </div>

                        {/* Screen Content */}
                        <div className="p-4">
                            {/* Screen Header */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                                    </svg>
                                </div>
                                <span className="font-semibold text-sm">{t.screens.job.title[lang]}</span>
                            </div>

                            {/* Job Details */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">{t.screens.job.client[lang]}</span>
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                        {t.screens.job.status[lang]}
                                    </span>
                                </div>
                                <p className="text-xs text-muted">{t.screens.job.address[lang]}</p>
                                <div className="pt-3 border-t border-border grid grid-cols-2 gap-3">
                                    <div>
                                        <p className="text-xs text-muted mb-0.5">{isAr ? "الميزانية" : "Budget"}</p>
                                        <p className="text-sm font-semibold">{isAr ? "٤٥,٠٠٠ ج.م" : "45,000 EGP"}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted mb-0.5">{isAr ? "المصروف" : "Spent"}</p>
                                        <p className="text-sm font-semibold">{isAr ? "٣٢,٥٠٠ ج.م" : "32,500 EGP"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Expense Log Screen */}
                    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-card">
                        {/* Phone Status Bar */}
                        <div className="flex items-center justify-between px-4 py-2 bg-muted/5 border-b border-border text-xs text-muted">
                            <span>{isAr ? "٩:٤١" : "9:41"}</span>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 18c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6z" />
                                </svg>
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
                                </svg>
                            </div>
                        </div>

                        {/* Screen Content */}
                        <div className="p-4">
                            {/* Screen Header */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                                    </svg>
                                </div>
                                <span className="font-semibold text-sm">{t.screens.expense.title[lang]}</span>
                            </div>

                            {/* Expense Items */}
                            <div className="space-y-2">
                                {t.screens.expense.items.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                                        <span className="text-sm">{item[lang]}</span>
                                    </div>
                                ))}
                                <div className="pt-2 flex items-center justify-between font-semibold">
                                    <span className="text-sm">{isAr ? "الإجمالي" : "Total"}</span>
                                    <span className="text-accent">{isAr ? "٢,٦٥٠ ج.م" : "2,650 EGP"}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quote Screen */}
                    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-card">
                        {/* Phone Status Bar */}
                        <div className="flex items-center justify-between px-4 py-2 bg-muted/5 border-b border-border text-xs text-muted">
                            <span>{isAr ? "٩:٤١" : "9:41"}</span>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 18c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6z" />
                                </svg>
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
                                </svg>
                            </div>
                        </div>

                        {/* Screen Content */}
                        <div className="p-4">
                            {/* Screen Header */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <span className="font-semibold text-sm">{t.screens.quote.title[lang]}</span>
                            </div>

                            {/* Quote Items */}
                            <div className="space-y-2">
                                {t.screens.quote.items.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between py-1.5 border-b border-border last:border-0 text-sm">
                                        <span>{item[lang]}</span>
                                    </div>
                                ))}
                                <div className="pt-2 flex items-center justify-between font-semibold">
                                    <span className="text-sm">{isAr ? "الإجمالي" : "Total"}</span>
                                    <span className="text-accent">{isAr ? "٣١,٥٠٠ ج.م" : "31,500 EGP"}</span>
                                </div>
                                <p className="text-xs text-muted text-center pt-2">
                                    {t.screens.quote.validity[lang]}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
