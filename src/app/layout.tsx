import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Nunito, Lora } from "next/font/google";
import "./globals.css";
import { RegisterServiceWorker } from "@/components/pwa";

const sans = Nunito({ variable: "--font-sans", subsets: ["latin"] });
const serif = Lora({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "My Life HQ",
  description: "A private personal growth and life management command centre.",
  robots: { index: false, follow: false },
  applicationName: "My Life HQ",
  appleWebApp: { capable: true, title: "Life HQ", statusBarStyle: "default" },
  icons: { apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0c1a36" },
    { media: "(prefers-color-scheme: dark)", color: "#070f22" },
  ],
};

// Before first paint: use the saved choice, or follow the device setting.
const themeScript = `(function(){try{var r=document.documentElement;if(!r.dataset.theme){r.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}}catch(e){}})()`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const saved = (await cookies()).get("lhq_theme")?.value;
  const theme = saved === "dark" || saved === "light" ? saved : undefined;
  return (
    <html lang="en" data-theme={theme} suppressHydrationWarning className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <RegisterServiceWorker />
        {children}
      </body>
    </html>
  );
}
