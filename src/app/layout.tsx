import type { Metadata } from "next";
import "./globals.css";
import "./animation-accessibility.css";

export const metadata: Metadata = {
  title: "Numaan Opai — Data Science & Machine Learning",
  description: "Selected data science, machine learning, and product projects by Numaan Opai, an MCA graduate based in Nagpur, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
