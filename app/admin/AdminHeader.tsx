import Link from "next/link";
import { logoutAction } from "./actions";

export default function AdminHeader({ live = false }: { live?: boolean }) {
  return (
    <header className="m-admin-header">
      <Link href="/admin" className="m-admin-brand">
        <span className="m-admin-brand__mark" aria-hidden="true">
          م
        </span>

        <span className="m-admin-brand__text">
          <strong>حلويات مؤنس</strong>
          <span>لوحة إدارة الطلبات</span>
        </span>
      </Link>

      <div className="m-admin-header__actions">
        {live ? <span className="m-admin-live">تحديث تلقائي</span> : null}

        <Link href="/" className="m-admin-btn m-admin-btn--ghost m-admin-btn--sm">
          عرض الموقع
        </Link>

        <form action={logoutAction}>
          <button
            type="submit"
            className="m-admin-btn m-admin-btn--ghost m-admin-btn--sm"
          >
            تسجيل الخروج
          </button>
        </form>
      </div>
    </header>
  );
}
