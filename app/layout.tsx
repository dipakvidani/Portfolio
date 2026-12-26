import type { Metadata } from "next";
import { profile } from "@/lib/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title} at DEV IT`,
  description: "Portfolio of Dipak Vidani, software developer at Dev Information Technology Limited in Ahmedabad. Explore experience, full-stack web projects, React, Next.js, Node.js, MongoDB and SQL.",
  openGraph: {
    title: `${profile.name} — ${profile.title} at DEV IT`,
    description: "Explore my professional journey, full-stack development projects and technical skills.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
