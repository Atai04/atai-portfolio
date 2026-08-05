import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import Providers from "@/components/Providers";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.en.meta.title,
  description: translations.en.meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        style={
          {
            "--font-space-grotesk": "'Space Grotesk', sans-serif",
            "--font-inter": "'Inter', sans-serif",
            "--font-jetbrains-mono": "'JetBrains Mono', monospace",
          } as React.CSSProperties
        }
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
