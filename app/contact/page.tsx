import type { Metadata } from "next";
import SiteShell from "../SiteShell";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description:
    "تواصل مع حلويات مؤنس — جرمانا، ساحة السيوف. هاتف، واتساب، أوقات العمل، ونموذج مراسلة مباشر.",
};

export default function Page() {
  return (
    <SiteShell>
      <ContactPage />
    </SiteShell>
  );
}
