"use client";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";
import { SOCIAL_METRICS } from "@/lib/config";

export function SocialProof() {
    const { lang } = useLanguage();
    const t = dictionary.proof;
    const isAr = lang === "ar";

    // Format numbers with Arabic numerals
    const formatNumber = (num: number) => {
        const formatted = num.toLocaleString(isAr ? "ar-EG" : "en-US");
        return formatted;
    };

    return (
        <Section id="proof">
            <Container>
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        {t.title[lang]}
                    </h2>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-16">
                    <MetricCard
                        number={formatNumber(SOCIAL_METRICS.contractors)}
                        suffix="+"
                        label={t.metrics.contractors[lang]}
                        icon={
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        }
                    />
                    <MetricCard
                        number={formatNumber(SOCIAL_METRICS.projects)}
                        suffix="+"
                        label={t.metrics.projects[lang]}
                        icon={
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                        }
                    />
                    <MetricCard
                        number={formatNumber(SOCIAL_METRICS.expenses)}
                        suffix="+"
                        label={t.metrics.expenses[lang]}
                        icon={
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        }
                    />
                </div>

                {/* Testimonials */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {t.testimonials.map((testimonial, i) => (
                        <div
                            key={i}
                            className="bg-card border border-border rounded-xl p-6 sm:p-8"
                        >
                            {/* Quote */}
                            <blockquote className="mb-6">
                                <p className="text-lg sm:text-xl leading-relaxed">
                                    &ldquo;{testimonial.quote[lang]}&rdquo;
                                </p>
                            </blockquote>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                                    <span className="text-sm font-semibold text-accent">
                                        {testimonial.name[lang].charAt(0)}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-medium text-sm">{testimonial.name[lang]}</p>
                                    <p className="text-xs text-muted">
                                        {testimonial.role[lang]} — {testimonial.location[lang]}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Credibility Anchors */}
                <div className="flex flex-wrap justify-center gap-3">
                    {t.anchors.map((anchor, i) => (
                        <Badge key={i} variant="default">
                            <svg className="w-3.5 h-3.5 text-accent ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {anchor[lang]}
                        </Badge>
                    ))}
                </div>
            </Container>
        </Section>
    );
}

function MetricCard({
    number,
    suffix,
    label,
    icon,
}: {
    number: string;
    suffix: string;
    label: string;
    icon: React.ReactNode;
}) {
    return (
        <div className="text-center p-6 rounded-xl bg-card border border-border">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-4">
                {icon}
            </div>
            <p className="text-3xl sm:text-4xl font-bold mb-1">
                {number}
                <span className="text-accent">{suffix}</span>
            </p>
            <p className="text-sm text-muted-foreground">{label}</p>
        </div>
    );
}
