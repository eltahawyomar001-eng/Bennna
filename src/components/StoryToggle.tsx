"use client";

import { useState } from "react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";

export function StoryToggle() {
    const { lang } = useLanguage();
    const t = dictionary.story;
    const [showAfter, setShowAfter] = useState(false);

    return (
        <Section id="story" background="muted">
            <Container size="narrow">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        {t.title[lang]}
                    </h2>
                </div>

                {/* Toggle Switch */}
                <div className="flex justify-center mb-10">
                    <div className="inline-flex items-center p-1 bg-card border border-border rounded-full">
                        <button
                            onClick={() => setShowAfter(false)}
                            className={`
                px-6 py-2.5 text-sm font-medium rounded-full
                transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
                ${!showAfter
                                    ? "bg-foreground text-background shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                                }
              `}
                            aria-pressed={!showAfter}
                        >
                            {t.before[lang]}
                        </button>
                        <button
                            onClick={() => setShowAfter(true)}
                            className={`
                px-6 py-2.5 text-sm font-medium rounded-full
                transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
                ${showAfter
                                    ? "bg-accent text-accent-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                                }
              `}
                            aria-pressed={showAfter}
                        >
                            {t.after[lang]}
                        </button>
                    </div>
                </div>

                {/* Content Cards */}
                <div className="relative">
                    {/* Before State */}
                    <div
                        className={`
              transition-all duration-300 ease-out
              ${showAfter ? "opacity-0 scale-95 absolute inset-0 pointer-events-none" : "opacity-100 scale-100"}
            `}
                        aria-hidden={showAfter}
                    >
                        <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-card">
                            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                                    {t.before[lang]}
                                </p>
                            </div>
                            <ul className="space-y-4">
                                {t.beforeItems.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center shrink-0 mt-0.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                        </span>
                                        <span className="text-muted-foreground">{item[lang]}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* After State */}
                    <div
                        className={`
              transition-all duration-300 ease-out
              ${!showAfter ? "opacity-0 scale-95 absolute inset-0 pointer-events-none" : "opacity-100 scale-100"}
            `}
                        aria-hidden={!showAfter}
                    >
                        <div className="bg-card border border-accent/20 rounded-xl p-6 sm:p-8 shadow-card">
                            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <p className="text-lg font-semibold text-accent">
                                    {t.after[lang]}
                                </p>
                            </div>
                            <ul className="space-y-4">
                                {t.afterItems.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <svg className="w-3 h-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </span>
                                        <span>{item[lang]}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
