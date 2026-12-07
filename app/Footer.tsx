import Link from "next/link";
import { navLinks, workingHours } from "./data";

export default function Footer() {
  return (
    <footer className="bg-chocolate-dark text-cream pt-16 pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                <span className="text-chocolate-dark font-bold text-xl font-kufi">
                  م
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gold font-kufi">
                  حلويات مؤنس
                </h3>
                <p className="text-sm text-gray-400">عنوان الجودة</p>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              محل حلويات دمشقي أصيل في قلب جرمانا – ساحة السيوف.
            </p>

            <div className="flex gap-3">
              <a
                href="https://instagram.com/mounes_kitchen_sweets"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-chocolate-dark transition"
                aria-label="Instagram"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gold font-bold text-lg mb-4 font-kufi">
              روابط سريعة
            </h4>

            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-gold transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold text-lg mb-4 font-kufi">
              تواصل معنا
            </h4>

            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <svg
                  className="w-5 h-5 text-gold shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a2 2 0 012.258-.949l4.493 1.498a2 2 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>

                <span className="text-gray-400" dir="ltr">
                  0937253737
                </span>
              </li>

              <li className="flex items-start gap-2 text-sm">
                <svg
                  className="w-5 h-5 text-gold shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>

                <span className="text-gray-400">
                  دمشق – جرمانا – ساحة السيوف
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold text-lg mb-4 font-kufi">
              ساعات العمل
            </h4>

            <ul className="space-y-1">
              {workingHours.map((row) => (
                <li className="flex justify-between text-sm" key={row.day}>
                  <span className="text-gray-400">{row.day}</span>
                  <span className="text-cream font-semibold" dir="ltr">
                    {row.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-sm text-gray-500">
            &copy; 2026 حلويات مؤنس – Mounes Sweets. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
