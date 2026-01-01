import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider, ThemeProvider } from "@/lib/providers";
import { BRAND } from "@/lib/config";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.name.ar} | ${BRAND.tagline.ar}`,
  description: "نظّم شغلك كمقاول. شغلانات، عملاء، تسعير، مصاريف، ومهام الفريق — كل ده في مكان واحد.",
  keywords: ["مقاول", "تشطيبات", "إدارة مشاريع", "مصاريف", "تسعير", "بناء"],
  authors: [{ name: BRAND.name.en }],
  openGraph: {
    title: `${BRAND.name.ar} | ${BRAND.tagline.ar}`,
    description: "نظّم شغلك كمقاول. شغلانات، عملاء، تسعير، مصاريف، ومهام الفريق.",
    type: "website",
    locale: "ar_EG",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${ibmPlexSansArabic.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

