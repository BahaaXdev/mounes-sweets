import type { Metadata, Viewport } from "next";
import { CartProvider } from "./cart";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "حلويات مؤنس – عنوان الجودة",
    template: "%s – حلويات مؤنس",
  },
  description:
    "محل حلويات دمشقي أصيل في قلب جرمانا – ساحة السيوف. حلويات شرقية وغربية، كيك ومعجنات، بمكونات مختارة وصناعة يومية.",
  applicationName: "حلويات مؤنس",
  openGraph: {
    title: "حلويات مؤنس – عنوان الجودة",
    description:
      "حلويات دمشقية فاخرة في قلب جرمانا. مكونات مختارة، صناعة يومية، وتفاصيل تصنع الفرق.",
    type: "website",
    locale: "ar_SY",
  },
};

export const viewport: Viewport = {
  themeColor: "#160d09",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className="js" suppressHydrationWarning>
      <body className="font-arabic bg-cream text-chocolate-dark antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
