import type { Metadata } from "next";
import SiteShell from "../SiteShell";
import CartPage from "./CartPage";

export const metadata: Metadata = {
  title: "سلة التسوق",
  description:
    "سلة تسوقك من حلويات مؤنس — راجع اختياراتك، عدّل الكميات، وأكمل طلبك.",
};

export default function Page() {
  return (
    <SiteShell>
      <CartPage />
    </SiteShell>
  );
}
