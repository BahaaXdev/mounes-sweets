import type { Metadata } from "next";
import SiteShell from "../SiteShell";
import CheckoutPage from "./CheckoutPage";

export const metadata: Metadata = {
  title: "إتمام الطلب",
  description:
    "إتمام طلبك من حلويات مؤنس — بيانات التوصيل، طريقة الدفع، وملخص الطلب.",
};

export default function Page() {
  return (
    <SiteShell>
      <CheckoutPage />
    </SiteShell>
  );
}
