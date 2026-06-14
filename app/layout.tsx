import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { FounderProvider } from "@/components/founder-provider";

export const metadata: Metadata = {
  title: "FounderOS x Codex",
  description: "AI co-founders for validating startup ideas and generating MVP plans."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <FounderProvider>
          <AppShell>{children}</AppShell>
        </FounderProvider>
      </body>
    </html>
  );
}
