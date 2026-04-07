import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dead Internet",
  description: "Daily puzzle games",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#e8e8e8]">
        {children}
      </body>
    </html>
  );
}
