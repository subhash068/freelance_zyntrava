import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Zyntrava Solutions | Premium Digital Engineering Agency",
  description: "Building Secure, High-Performance Digital Experiences. Specializing in Web Development, Cybersecurity, and SEO.",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Zyntrava Solutions | Premium Digital Engineering",
    description: "Building Secure, High-Performance Digital Experiences.",
    images: ["/logo.png"],
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark overflow-x-hidden">
      <body
        className={cn(
          inter.variable,
          poppins.variable,
          "antialiased min-h-screen bg-background font-sans overflow-x-hidden text-foreground"
        )}
      >
        {children}
      </body>
    </html>
  );
}
