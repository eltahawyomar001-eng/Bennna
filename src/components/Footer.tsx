"use client";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Button, WhatsAppIcon } from "@/components/Button";
import { BRAND } from "@/lib/config";
import { dictionary } from "@/lib/dictionary";
import { useLanguage } from "@/lib/providers";

export function Footer() {
    const { lang } = useLanguage();
    const t = dictionary.footer;
    const isAr = lang === "ar";

    return (
        <>
            {/* Final CTA Block */}
            <section id="cta" className="py-16 sm:py-24 bg-muted/5 border-y border-border">
                <Container size="narrow">
                    <div className="text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                            {t.cta.title[lang]}
                        </h2>
                        <p className="text-muted-foreground mb-8 text-lg max-w-md mx-auto">
                            {t.cta.subtitle[lang]}
                        </p>
                        <Button
                            variant="primary"
                            size="lg"
                            href={BRAND.whatsapp}
                            icon={<WhatsAppIcon className="w-5 h-5" />}
                        >
                            {dictionary.hero.cta.primary[lang]}
                        </Button>
                    </div>
                </Container>
            </section>

            {/* Footer */}
            <footer className="py-8 border-t border-border bg-background">
                <Container>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                                <span className="text-white font-bold text-sm">
                                    {BRAND.name[lang].charAt(0)}
                                </span>
                            </div>
                            <span className="font-semibold">{BRAND.name[lang]}</span>
                        </div>

                        {/* Links */}
                        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
                            <a href="#" className="hover:text-foreground transition-colors">
                                {t.links.privacy[lang]}
                            </a>
                            <a href="#" className="hover:text-foreground transition-colors">
                                {t.links.terms[lang]}
                            </a>
                        </nav>

                        {/* Copyright */}
                        <p className="text-sm text-muted-foreground">
                            © {BRAND.year} {BRAND.name[lang]}. {t.copyright[lang]}.
                        </p>
                    </div>
                </Container>
            </footer>
        </>
    );
}
