import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-wave-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wave Music — Legal & Cookie Policy",
  description:
    "Official Wave Music Cookie Policy, Privacy Policy, User Guidelines, and Legal Information.",
  icons: {
    icon: "/assets/icon-32.png",
    apple: "/assets/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-[#181818] font-sans">
        {children}
      </body>
    </html>
  );
}
