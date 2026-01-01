"use client";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";

export function HowItWorks() {
    const { lang } = useLanguage();
    const t = dictionary.howItWorks;

    return (
        <Section id="how" background="muted">
            <Container>
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold">
                        {t.title[lang]}
                    </h2>
                </div>

                {/* Steps - Flow Diagram Style */}
                <div className="relative">
                    {/* Connecting Line (desktop) */}
                    <div
                        className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2 z-0"
                        aria-hidden="true"
                    />

                    {/* Steps Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
                        {t.steps.map((step, i) => (
                            <div key={i} className="relative flex flex-col items-center text-center">
                                {/* Step Card */}
                                <div className="relative z-10 bg-background border border-border rounded-xl p-6 w-full max-w-xs">
                                    {/* Step Number */}
                                    <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                                        {step.number}
                                    </div>

                                    {/* Step Content */}
                                    <h3 className="text-lg font-semibold mb-2">{step.title[lang]}</h3>
                                    <p className="text-sm text-muted-foreground">{step.desc[lang]}</p>
                                </div>

                                {/* Arrow connector (desktop, except last) */}
                                {i < t.steps.length - 1 && (
                                    <div
                                        className="hidden lg:flex absolute top-1/2 -translate-y-1/2 start-full w-full items-center justify-center z-0"
                                        aria-hidden="true"
                                    >
                                        <svg
                                            className="w-6 h-6 text-accent -translate-x-1/2 rtl:translate-x-1/2 rtl:rotate-180"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                                        </svg>
                                    </div>
                                )}

                                {/* Arrow connector (mobile, except last) */}
                                {i < t.steps.length - 1 && (
                                    <div
                                        className="lg:hidden flex justify-center py-4"
                                        aria-hidden="true"
                                    >
                                        <svg
                                            className="w-6 h-6 text-accent rotate-90"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
