import type { Metadata } from "next";
import SiteShell from "../SiteShell";
import MenuPage from "./MenuPage";

export const metadata: Metadata = {
  title: "المنيو",
  description:
    "منيو حلويات مؤنس: الحلويات الشرقية والغربية، الكيك، البتيفور والإكلير، المخبوزات وعروض المناسبات.",
};

export default function Page() {
  return (
    <SiteShell>
      <MenuPage category="all" />
    </SiteShell>
  );
}
