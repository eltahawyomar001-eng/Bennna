"use client";

import { useState } from "react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Button, WhatsAppIcon } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { dictionary } from "@/lib/dictionary";
import { BRAND, PRICING } from "@/lib/config";
import { useLanguage } from "@/lib/providers";

export function Pricing() {
    const { lang } = useLanguage();
    const t = dictionary.pricing;
    const [yearly, setYearly] = useState(false);
    const isAr = lang === "ar";

    const formatPrice = (price: number) => {
        return isAr
            ? price.toLocaleString("ar-EG")
            : price.toLocaleString("en-US");
    };

    return (
        <Section id="pricing">
            <Container size="narrow">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        {t.title[lang]}
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        {t.subtitle[lang]}
                    </p>
                </div>

                {/* Billing Toggle */}
                <div className="flex justify-center items-center gap-4 mb-12">
                    <span className={`text-sm ${!yearly ? "font-medium" : "text-muted-foreground"}`}>
                        {t.monthly[lang]}
                    </span>
                    <button
                        onClick={() => setYearly(!yearly)}
                        className="relative w-14 h-7 rounded-full bg-muted/20 border border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        role="switch"
                        aria-checked={yearly}
                    >
                        <span
                            className={`
                absolute top-1 w-5 h-5 rounded-full bg-accent transition-all duration-200
                ${yearly ? "start-8" : "start-1"}
              `}
                        />
                    </button>
                    <span className={`text-sm flex items-center gap-2 ${yearly ? "font-medium" : "text-muted-foreground"}`}>
                        {t.yearly[lang]}
                        <Badge variant="success">{t.yearlySave[lang]}</Badge>
                    </span>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Basic Tier */}
                    <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
                        <div className="mb-6">
                            <h3 className="text-xl font-semibold mb-2">
                                {t.tiers.basic.name[lang]}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                {t.tiers.basic.desc[lang]}
                            </p>
                        </div>

                        <div className="mb-6">
                            <span className="text-4xl font-bold">
                                {formatPrice(yearly ? PRICING.tiers.basic.yearly : PRICING.tiers.basic.monthly)}
                            </span>
                            <span className="text-muted-foreground mr-2">
                                {" "}{PRICING.currency[lang]}
                            </span>
                            <span className="text-sm text-muted-foreground">
                                {yearly ? dictionary.common.perYear[lang] : dictionary.common.perMonth[lang]}
                            </span>
                        </div>

                        <ul className="space-y-3 mb-8">
                            {t.tiers.basic.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm">
                                    <svg className="w-4 h-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {feature[lang]}
                                </li>
                            ))}
                        </ul>

                        <Button
                            variant="secondary"
                            className="w-full"
                            href={BRAND.whatsapp}
                            icon={<WhatsAppIcon className="w-4 h-4" />}
                        >
                            {t.cta[lang]}
                        </Button>
                    </div>

                    {/* Pro Tier */}
                    <div className="relative bg-card border-2 border-accent rounded-xl p-6 sm:p-8">
                        {/* Popular Badge - inline at top */}
                        <div className="mb-4">
                            <Badge variant="accent">
                                {isAr ? "الأكثر طلباً" : "Most Popular"}
                            </Badge>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-xl font-semibold mb-2">
                                {t.tiers.pro.name[lang]}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                {t.tiers.pro.desc[lang]}
                            </p>
                        </div>

                        <div className="mb-6">
                            <span className="text-4xl font-bold">
                                {formatPrice(yearly ? PRICING.tiers.pro.yearly : PRICING.tiers.pro.monthly)}
                            </span>
                            <span className="text-muted-foreground mr-2">
                                {" "}{PRICING.currency[lang]}
                            </span>
                            <span className="text-sm text-muted-foreground">
                                {yearly ? dictionary.common.perYear[lang] : dictionary.common.perMonth[lang]}
                            </span>
                        </div>

                        <ul className="space-y-3 mb-8">
                            {t.tiers.pro.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm">
                                    <svg className="w-4 h-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {feature[lang]}
                                </li>
                            ))}
                        </ul>

                        <Button
                            variant="primary"
                            className="w-full"
                            href={BRAND.whatsapp}
                            icon={<WhatsAppIcon className="w-4 h-4" />}
                        >
                            {t.cta[lang]}
                        </Button>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
