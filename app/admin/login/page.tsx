import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/app/lib/admin-auth";
import LoginGate from "../LoginGate";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminLoginPage() {
  if (await isAdmin()) {
    redirect("/admin");
  }

  return <LoginGate />;
}
