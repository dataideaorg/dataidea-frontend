import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Text } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE } from "@/lib/site";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const serif = DM_Serif_Text({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif" });

const title = "DATAIDEA: Programming for data science, live in 12 weeks";
const description =
  "A live 12-week data science course from Kampala. Start with your first line of Python and finish with your own project and a certificate anyone can verify.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | DATAIDEA" },
  description,
  openGraph: { type: "website", siteName: "DATAIDEA", images: ["/logo.png"] },
  twitter: { card: "summary", site: "@dataideaorg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === "production" && (
          <>
            <Script src="https://www.googletagmanager.com/gtag/js?id=G-ZD84FCME05" />
            <Script id="gtag">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-ZD84FCME05');gtag('config','AW-17721193814');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
