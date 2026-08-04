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

export const metadata: Metadata = {
  title: "Atai Beisheev — Junior Python & AI Developer",
  description:
    "Portfolio of Atai Beisheev — Junior Python & AI Developer specializing in embedded systems, AI/API integration, and web development. Based in İzmir, Turkey.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        style={
          {
            "--font-space-grotesk": "'Space Grotesk', sans-serif",
            "--font-inter": "'Inter', sans-serif",
            "--font-jetbrains-mono": "'JetBrains Mono', monospace",
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
