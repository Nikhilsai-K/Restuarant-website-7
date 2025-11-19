import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "NexaTech Solutions - Leading Technology & Software Company",
  description: "NexaTech Solutions is a cutting-edge technology company providing innovative software solutions, cloud services, AI/ML, web & mobile development, and IT consulting. Transform your business with our expert team.",
  keywords: "technology company, software development, cloud services, AI solutions, machine learning, web development, mobile apps, IT consulting, digital transformation, enterprise software",
  authors: [{ name: "NexaTech Solutions" }],
  openGraph: {
    title: "NexaTech Solutions - Leading Technology & Software Company",
    description: "Transform your business with innovative technology solutions from NexaTech Solutions.",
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
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
