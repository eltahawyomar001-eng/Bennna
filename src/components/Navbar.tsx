"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/Container";
import { Button, WhatsAppIcon } from "@/components/Button";
import { BRAND } from "@/lib/config";
import { dictionary } from "@/lib/dictionary";
import { useLanguage, useTheme } from "@/lib/providers";

export function Navbar() {
    const { lang, setLang } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { href: "#problem", label: dictionary.nav.features[lang] },
        { href: "#pricing", label: dictionary.nav.pricing[lang] },
        { href: "#faq", label: dictionary.nav.faq[lang] },
        { href: "#demo", label: dictionary.nav.demo[lang] },
    ];

    return (
        <header
            className={`
        fixed top-0 inset-x-0 z-50 transition-all duration-200
        ${isScrolled
                    ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
                    : "bg-transparent"
                }
      `}
        >
            <Container>
                <nav className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
                            <span className="text-white font-bold">
                                {BRAND.name[lang].charAt(0)}
                            </span>
                        </div>
                        <span className="font-semibold text-lg">{BRAND.name[lang]}</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-3">
                        {/* Language Toggle */}
                        <button
                            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                            className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-xs font-medium hover:bg-muted/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
                        >
                            {lang === "ar" ? "EN" : "ع"}
                        </button>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                        >
                            {theme === "light" ? (
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            )}
                        </button>

                        {/* WhatsApp CTA (desktop) */}
                        <div className="hidden sm:block">
                            <Button
                                variant="primary"
                                size="sm"
                                href={BRAND.whatsapp}
                                icon={<WhatsAppIcon className="w-4 h-4" />}
                            >
                                {dictionary.hero.cta.primary[lang]}
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            aria-label="Toggle menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? (
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-border animate-fade-in">
                        <div className="flex flex-col gap-2">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="px-4 py-3 text-sm rounded-lg hover:bg-muted/10 transition-colors"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="pt-2 px-4">
                                <Button
                                    variant="primary"
                                    size="md"
                                    href={BRAND.whatsapp}
                                    icon={<WhatsAppIcon className="w-4 h-4" />}
                                    className="w-full"
                                >
                                    {dictionary.hero.cta.primary[lang]}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </Container>
        </header>
    );
}
