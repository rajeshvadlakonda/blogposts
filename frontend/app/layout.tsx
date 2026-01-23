import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Rajesh Vadlakonda",
  description:
    "A technical blog focused on frontend-heavy full-stack development.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          backgroundColor: "var(--bg)",
          color: "var(--text"
        }}     
      >
     <div className="mx-auto max-w-2xl px-4 py-8">
          {children}
        </div>
        {/* {children} */}
      </body>
    </html>
  );
}
