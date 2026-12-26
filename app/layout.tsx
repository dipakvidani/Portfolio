import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dipak Vidani — Software Developer",
  description: "Portfolio of Dipak Vidani, a software developer in Ahmedabad building thoughtful web applications with React, Next.js, Node.js and SQL.",
  openGraph: {
    title: "Dipak Vidani — Software Developer",
    description: "Building useful digital products with thoughtful engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
