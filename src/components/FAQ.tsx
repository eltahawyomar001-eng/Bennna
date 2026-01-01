"use client";

import { useState } from "react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";

export function FAQ() {
    const { lang } = useLanguage();
    const t = dictionary.faq;

    return (
        <Section id="faq" background="muted">
            <Container size="narrow">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold">
                        {t.title[lang]}
                    </h2>
                </div>

                {/* Accordion */}
                <div className="space-y-3">
                    {t.items.map((item, i) => (
                        <FAQItem
                            key={i}
                            question={item.q[lang]}
                            answer={item.a[lang]}
                        />
                    ))}
                </div>
            </Container>
        </Section>
    );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between gap-4 p-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                aria-expanded={isOpen}
            >
                <span className="text-base font-medium">{question}</span>
                <svg
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div
                className={`
          overflow-hidden transition-all duration-200 ease-out
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
            >
                <div className="px-5 pb-5 pt-0">
                    <p className="text-muted-foreground leading-relaxed">{answer}</p>
                </div>
            </div>
        </div>
    );
}
