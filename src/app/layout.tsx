import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReceiptAI - Receipt to Form",
  description: "Extract data from receipts using AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col bg-slate-50 text-slate-900`}>
        <Toaster position="top-right" />
        <header className="bg-white border-b border-slate-200 py-4">
          <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-600">ReceiptAI</h1>
            <nav className="text-sm text-slate-500">
              AI Intern Assessment
            </nav>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="py-8 border-t border-slate-200 text-center text-sm text-slate-500">
          Built with Gemini & Next.js
        </footer>
      </body>
    </html>
  );
}
