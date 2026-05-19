import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Day One — Generative-UI Onboarding",
  description:
    "A conversational generative-UI demo. Type a plain-language request; Claude returns structured data; the app draws the right interactive onboarding component — a wizard, a progress ring, a checklist — not a chat transcript.",
  openGraph: {
    title: "Day One — Generative-UI Onboarding",
    description:
      "Type a request, get a real interactive UI. Structured outputs from Claude, dynamically rendered React components. Built by Bruce Davis.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
