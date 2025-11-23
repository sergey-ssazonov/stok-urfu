import type { Metadata } from "next";
import { CommonLayout } from "@/src/shared/components/layouts/commonLayout";
import TLayout from "@/src/shared/types/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "STOK",
  description: "STOK URFU",
};

export default function RootLayout({ children }: Readonly<TLayout>) {
  return <CommonLayout>{children}</CommonLayout>;
}

