import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Briefed",
  description: "AI Chief of Staff with life branches",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body-main text-body-main antialiased">
        {children}
      </body>
    </html>
  );
}