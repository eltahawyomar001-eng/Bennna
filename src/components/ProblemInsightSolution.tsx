"use client";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";

export function ProblemInsightSolution() {
    const { lang } = useLanguage();
    const t = dictionary.problem;

    return (
        <Section id="problem" className="border-t border-border">
            <Container>
                {/* Editorial Split Layout */}
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
                    {/* Left Column - Pain Points */}
                    <div className="lg:col-span-5">
                        <p className="text-sm font-medium text-accent uppercase tracking-wide mb-6">
                            {t.title[lang]}
                        </p>

                        <ul className="space-y-0">
                            {t.pains.map((pain, i) => (
                                <li
                                    key={i}
                                    className="py-4 border-b border-border first:pt-0 last:border-0"
                                >
                                    <div className="flex items-start gap-4">
                                        <span className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center shrink-0 mt-0.5">
                                            <svg className="w-3.5 h-3.5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </span>
                                        <span className="text-lg">{pain[lang]}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Center Divider (desktop only) */}
                    <div className="hidden lg:flex lg:col-span-1 justify-center">
                        <div className="w-px bg-border h-full" />
                    </div>

                    {/* Right Column - Insight + Solution */}
                    <div className="lg:col-span-6 flex flex-col justify-center">
                        {/* Big Insight Number */}
                        <div className="mb-8">
                            <p className="text-7xl sm:text-8xl font-bold text-accent leading-none mb-4">
                                {t.insight.number[lang]}
                            </p>
                            <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-md">
                                {t.insight.text[lang]}
                            </p>
                        </div>

                        {/* Solution Statement */}
                        <div className="pt-8 border-t border-border">
                            <p className="text-2xl sm:text-3xl font-medium leading-snug text-balance">
                                {t.solution[lang]}
                            </p>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
