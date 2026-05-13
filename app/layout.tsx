import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Factory Website Diagnostic Demo — CNC & Laser Industry",
  description: "用于给工厂老板演示官网改造前后差异的静态成交工具"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head><meta name="viewport" content="width=device-width, initial-scale=1" /></head>
      <body>{children}</body>
    </html>
  );
}
