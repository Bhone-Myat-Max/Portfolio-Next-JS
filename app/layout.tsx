import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhone Myat Tin Tun Khaing — Software Developer",
  description:
    "Portfolio of Bhone Myat Tin Tun Khaing, a software developer with 6 months of experience using Next.js, TypeScript, shadcn/ui, Laravel, and Inertia.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
