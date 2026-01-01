// Simple AR/EN dictionary - no heavy i18n library needed
import type { Language } from "./config";

export const dictionary = {
    // Navigation
    nav: {
        features: { ar: "المميزات", en: "Features" },
        pricing: { ar: "الأسعار", en: "Pricing" },
        faq: { ar: "الأسئلة", en: "FAQ" },
        demo: { ar: "الديمو", en: "Demo" },
    },

    // Hero
    hero: {
        headline: {
            ar: "حوّل الفوضى\nلنظام بسيط",
            en: "Turn chaos\ninto a simple system",
        },
        subheadline: {
            ar: "شغل الموقع، المكالمات، الورق، الفواتير الضايعة — كل ده في مكان واحد: شغلانات، عملاء، تسعير، مصاريف، ومهام الفريق.",
            en: "Site work, calls, papers, lost receipts — all in one place: jobs, clients, quotes, expenses, and team tasks.",
        },
        cta: {
            primary: { ar: "ابدأ على واتساب", en: "Start on WhatsApp" },
            secondary: { ar: "شوف الديمو", en: "See Demo" },
        },
        trust: {
            ar: "بدون كريدت كارد • إعداد خلال 10 دقائق",
            en: "No credit card • Setup in 10 minutes",
        },
    },

    // Problem → Insight → Solution
    problem: {
        title: { ar: "المشكلة واضحة", en: "The problem is clear" },
        pains: [
            { ar: "مصاريف بتضيع", en: "Expenses getting lost" },
            { ar: "فواتير مش منظمة", en: "Unorganized receipts" },
            { ar: "متابعة الصنايعية صعبة", en: "Tracking workers is hard" },
            { ar: "تسعير غلط", en: "Wrong pricing" },
            { ar: "تأخير تسليم", en: "Delayed delivery" },
        ],
        insight: {
            number: { ar: "٧٣٪", en: "73%" },
            text: {
                ar: "من المقاولين بيخسروا فلوس بسبب عدم التنظيم",
                en: "of contractors lose money due to disorganization",
            },
        },
        solution: {
            ar: "الحل مش تطبيق معقد. الحل نظام بسيط يمشي معاك في الموقع.",
            en: "The solution isn't a complex app. It's a simple system that works with you on-site.",
        },
    },

    // Story Toggle
    story: {
        title: { ar: "قبل وبعد", en: "Before & After" },
        before: { ar: "قبل", en: "Before" },
        after: { ar: "بعد", en: "After" },
        beforeItems: [
            { ar: "ورق ضايع في الجيب", en: "Papers lost in pockets" },
            { ar: "مكالمات كتير ومتابعة صعبة", en: "Too many calls, hard to track" },
            { ar: "مفيش سجل للمصاريف", en: "No expense records" },
            { ar: "تسعير بالتخمين", en: "Guessing on pricing" },
        ],
        afterItems: [
            { ar: "كل حاجة في التطبيق", en: "Everything in the app" },
            { ar: "تنظيم واحد لكل شغلانة", en: "One system for each job" },
            { ar: "مصاريف مسجلة بالصورة", en: "Expenses with photos" },
            { ar: "تسعير دقيق من التاريخ", en: "Accurate pricing from history" },
        ],
    },

    // Social Proof
    proof: {
        title: { ar: "مقاولين زيك اتحولوا", en: "Contractors like you transformed" },
        metrics: {
            contractors: { ar: "مقاول نشط", en: "active contractors" },
            projects: { ar: "مشروع مسجل", en: "registered projects" },
            expenses: { ar: "ج.م مصاريف متتبعة", en: "EGP expenses tracked" },
        },
        testimonials: [
            {
                quote: {
                    ar: "أول مرة أعرف فين فلوسي بالظبط كل شهر",
                    en: "First time I know exactly where my money goes each month",
                },
                name: { ar: "أحمد محمود", en: "Ahmed Mahmoud" },
                role: { ar: "مقاول تشطيبات", en: "Finishing contractor" },
                location: { ar: "مدينة نصر", en: "Nasr City" },
            },
            {
                quote: {
                    ar: "التسعير بقى أسرع وأدق، والعميل بيحترمني أكتر",
                    en: "Pricing is faster and more accurate, clients respect me more",
                },
                name: { ar: "محمد سعيد", en: "Mohamed Said" },
                role: { ar: "ملاحظ عمارات", en: "Building supervisor" },
                location: { ar: "المعادي", en: "Maadi" },
            },
        ],
        anchors: [
            { ar: "بياناتك عندك", en: "Your data stays yours" },
            { ar: "تصدير Excel/PDF", en: "Export Excel/PDF" },
            { ar: "دعم واتساب", en: "WhatsApp support" },
        ],
    },

    // How It Works
    howItWorks: {
        title: { ar: "إزاي بيشتغل", en: "How it works" },
        steps: [
            {
                number: "١",
                title: { ar: "سجّل العميل", en: "Register client" },
                desc: { ar: "اسم، رقم، عنوان", en: "Name, number, address" },
            },
            {
                number: "٢",
                title: { ar: "اعمل عرض سعر", en: "Create quote" },
                desc: { ar: "بنود واضحة وسعر شامل", en: "Clear items and total price" },
            },
            {
                number: "٣",
                title: { ar: "نفّذ وتابع", en: "Execute & track" },
                desc: { ar: "مهام يومية ومصاريف", en: "Daily tasks and expenses" },
            },
            {
                number: "٤",
                title: { ar: "حصّل واطلع تقرير", en: "Collect & report" },
                desc: { ar: "فاتورة نهائية وتصدير", en: "Final invoice and export" },
            },
        ],
    },

    // Pricing
    pricing: {
        title: { ar: "أسعار بسيطة", en: "Simple pricing" },
        subtitle: {
            ar: "اختار اللي يناسبك، غيّر في أي وقت",
            en: "Choose what fits, change anytime",
        },
        monthly: { ar: "شهري", en: "Monthly" },
        yearly: { ar: "سنوي", en: "Yearly" },
        yearlySave: { ar: "وفّر شهرين", en: "Save 2 months" },
        tiers: {
            basic: {
                name: { ar: "أساسي", en: "Basic" },
                desc: { ar: "للمقاول الفردي", en: "For solo contractors" },
                features: [
                    { ar: "٣ مشاريع نشطة", en: "3 active projects" },
                    { ar: "تسجيل مصاريف", en: "Expense tracking" },
                    { ar: "عروض أسعار", en: "Quotes" },
                    { ar: "دعم واتساب", en: "WhatsApp support" },
                ],
            },
            pro: {
                name: { ar: "احترافي", en: "Pro" },
                desc: { ar: "للفريق الصغير", en: "For small teams" },
                features: [
                    { ar: "مشاريع غير محدودة", en: "Unlimited projects" },
                    { ar: "٥ مستخدمين", en: "5 users" },
                    { ar: "تقارير متقدمة", en: "Advanced reports" },
                    { ar: "تصدير Excel/PDF", en: "Excel/PDF export" },
                    { ar: "دعم أولوية", en: "Priority support" },
                ],
            },
        },
        cta: { ar: "ابدأ مجاناً", en: "Start free" },
    },

    // FAQ
    faq: {
        title: { ar: "أسئلة شائعة", en: "FAQ" },
        items: [
            {
                q: { ar: "هل ينفع من الموبايل؟", en: "Does it work on mobile?" },
                a: {
                    ar: "أيوه، التطبيق متصمم للموبايل أولاً. تقدر تستخدمه من أي موبايل أندرويد أو آيفون.",
                    en: "Yes, the app is mobile-first. You can use it from any Android or iPhone.",
                },
            },
            {
                q: { ar: "هل لازم إنترنت قوي؟", en: "Do I need strong internet?" },
                a: {
                    ar: "لا، التطبيق خفيف جداً ويشتغل حتى على 3G. وكمان بيحفظ البيانات لو النت قطع.",
                    en: "No, the app is very lightweight and works on 3G. It also saves data if you lose connection.",
                },
            },
            {
                q: { ar: "هل بيدعم عربي؟", en: "Does it support Arabic?" },
                a: {
                    ar: "طبعاً، الواجهة كلها بالعربي والأرقام عربية. وتقدر تطلع تقارير بالعربي.",
                    en: "Of course, the entire interface is in Arabic with Arabic numerals. You can also export reports in Arabic.",
                },
            },
            {
                q: {
                    ar: "هل أقدر أطلع تقرير للمحاسب؟",
                    en: "Can I export reports for my accountant?",
                },
                a: {
                    ar: "أيوه، تقدر تصدّر كل حاجة Excel أو PDF. المحاسب هيفرح بيك.",
                    en: "Yes, you can export everything to Excel or PDF. Your accountant will love you.",
                },
            },
            {
                q: { ar: "بياناتي آمنة؟", en: "Is my data safe?" },
                a: {
                    ar: "بياناتك مشفرة ومحفوظة على سيرفرات آمنة. وتقدر تصدّرها في أي وقت.",
                    en: "Your data is encrypted and stored on secure servers. You can export it anytime.",
                },
            },
        ],
    },

    // Footer
    footer: {
        cta: {
            title: { ar: "جاهز تنظّم شغلك؟", en: "Ready to organize your work?" },
            subtitle: {
                ar: "ابدأ مجاناً، بدون التزام",
                en: "Start free, no commitment",
            },
        },
        links: {
            privacy: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
            terms: { ar: "الشروط والأحكام", en: "Terms & Conditions" },
        },
        copyright: {
            ar: "جميع الحقوق محفوظة",
            en: "All rights reserved",
        },
    },

    // Common
    common: {
        learnMore: { ar: "اعرف أكتر", en: "Learn more" },
        startNow: { ar: "ابدأ الآن", en: "Start now" },
        perMonth: { ar: "/شهر", en: "/month" },
        perYear: { ar: "/سنة", en: "/year" },
    },

    // Demo Screens
    demo: {
        title: { ar: "شوف التطبيق", en: "See the app" },
        screens: {
            job: {
                title: { ar: "شغلانة", en: "Job" },
                client: { ar: "عميل: أحمد محمود", en: "Client: Ahmed Mahmoud" },
                address: { ar: "مدينة نصر، شارع مصطفى النحاس", en: "Nasr City, Mostafa Nahas St" },
                status: { ar: "جاري التنفيذ", en: "In Progress" },
                budget: { ar: "الميزانية: ٤٥,٠٠٠ ج.م", en: "Budget: 45,000 EGP" },
                spent: { ar: "المصروف: ٣٢,٥٠٠ ج.م", en: "Spent: 32,500 EGP" },
            },
            expense: {
                title: { ar: "مصاريف اليوم", en: "Today's Expenses" },
                items: [
                    { ar: "أسمنت ٥ شكاير - ١,٢٥٠ ج.م", en: "Cement 5 bags - 1,250 EGP" },
                    { ar: "رمل ٢ متر - ٨٠٠ ج.م", en: "Sand 2m³ - 800 EGP" },
                    { ar: "أجرة صنايعي - ٦٠٠ ج.م", en: "Worker wage - 600 EGP" },
                ],
                total: { ar: "الإجمالي: ٢,٦٥٠ ج.م", en: "Total: 2,650 EGP" },
            },
            quote: {
                title: { ar: "عرض سعر", en: "Quote" },
                items: [
                    { ar: "سيراميك أرضيات - ١٢,٠٠٠ ج.م", en: "Floor tiles - 12,000 EGP" },
                    { ar: "دهانات - ٨,٠٠٠ ج.م", en: "Painting - 8,000 EGP" },
                    { ar: "كهرباء - ٦,٥٠٠ ج.م", en: "Electrical - 6,500 EGP" },
                    { ar: "سباكة - ٥,٠٠٠ ج.م", en: "Plumbing - 5,000 EGP" },
                ],
                total: { ar: "الإجمالي: ٣١,٥٠٠ ج.م", en: "Total: 31,500 EGP" },
                validity: { ar: "صالح لمدة ١٤ يوم", en: "Valid for 14 days" },
            },
        },
    },
} as const;

export type Dictionary = typeof dictionary;

// Helper to get translation
export function t<K extends keyof typeof dictionary>(
    section: K,
    lang: Language
): (typeof dictionary)[K] {
    return dictionary[section];
}
