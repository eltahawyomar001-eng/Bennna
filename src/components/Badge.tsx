import React from "react";

type BadgeProps = {
    children: React.ReactNode;
    variant?: "default" | "accent" | "success" | "warning";
    className?: string;
};

export function Badge({
    children,
    variant = "default",
    className = "",
}: BadgeProps) {
    const variantClasses = {
        default: "bg-muted/10 text-muted-foreground border-border",
        accent: "bg-accent-muted text-accent border-accent/20",
        success: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800",
        warning: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800",
    };

    return (
        <span
            className={`
        inline-flex items-center
        px-2.5 py-0.5
        text-xs font-medium
        rounded-full
        border
        ${variantClasses[variant]}
        ${className}
      `}
        >
            {children}
        </span>
    );
}
