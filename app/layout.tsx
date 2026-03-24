import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex Mercer Fitness | Elite Personal Training in NYC",
  description:
    "Transform your body with NYC's #1 rated personal trainer. NASM-certified, ex-military discipline, 500+ clients transformed. Book your free consultation today.",
  keywords: [
    "personal trainer NYC",
    "elite fitness training",
    "NASM certified trainer",
    "body transformation",
    "online coaching",
    "nutrition planning",
  ],
  openGraph: {
    title: "Alex Mercer Fitness | Elite Personal Training",
    description: "Transform your body with NYC's #1 rated personal trainer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-dark text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
