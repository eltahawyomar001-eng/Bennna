import React from "react";

type SectionProps = {
    children: React.ReactNode;
    className?: string;
    id?: string;
    as?: "section" | "div" | "article";
    background?: "default" | "muted" | "accent";
    spacing?: "default" | "tight" | "loose";
};

export function Section({
    children,
    className = "",
    id,
    as: Component = "section",
    background = "default",
    spacing = "default",
}: SectionProps) {
    const bgClasses = {
        default: "bg-background",
        muted: "bg-muted/5",
        accent: "bg-accent-muted",
    };

    const spacingClasses = {
        tight: "py-12 sm:py-16",
        default: "py-16 sm:py-24 lg:py-32",
        loose: "py-24 sm:py-32 lg:py-40",
    };

    return (
        <Component
            id={id}
            className={`relative ${bgClasses[background]} ${spacingClasses[spacing]} ${className}`}
        >
            {children}
        </Component>
    );
}
