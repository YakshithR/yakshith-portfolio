import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yakshith R. | Cloud & DevOps Engineer",
  description: "Cloud and DevOps engineering portfolio — infrastructure, automation and reliable systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
