// Brand configuration - single source of truth for all brand-related values
// Change values here to rebrand the entire site

export const BRAND = {
  name: {
    ar: "بناء",
    en: "Benaa",
  },
  tagline: {
    ar: "نظّم شغلك، وفّر وقتك",
    en: "Organize your work, save your time",
  },
  whatsapp: "https://wa.me/201000000000?text=مرحبا، أريد معرفة المزيد عن بناء",
  email: "hello@benaa.app",
  year: 2024,
} as const;

export const PRICING = {
  currency: {
    ar: "ج.م",
    en: "EGP",
  },
  tiers: {
    basic: {
      monthly: 299,
      yearly: 2499,
    },
    pro: {
      monthly: 599,
      yearly: 4999,
    },
  },
} as const;

export const SOCIAL_METRICS = {
  contractors: 500,
  projects: 2000,
  expenses: 5000000,
} as const;

export type Language = "ar" | "en";
