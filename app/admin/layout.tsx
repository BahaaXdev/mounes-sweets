import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/admin.css";

export const metadata: Metadata = {
  title: "لوحة التحكم",
  description: "إدارة طلبات حلويات مؤنس.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const instant = false;

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="m-admin" dir="rtl">
      {children}
    </div>
  );
}
