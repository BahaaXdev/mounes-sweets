import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin, usingDemoPassword } from "@/app/lib/admin-auth";
import {
  ORDER_STATUSES,
  STATUS_LABELS,
  getOrderStats,
  listOrders,
  type Order,
  type OrderStatus,
} from "@/app/lib/db";
import AdminAutoRefresh from "./AdminAutoRefresh";
import AdminHeader from "./AdminHeader";
import LoginGate from "./LoginGate";
import { updateStatusAction } from "./actions";

export const metadata: Metadata = {
  title: "الطلبات",
  robots: { index: false, follow: false },
};

export const instant = false;

const numberFormat = new Intl.NumberFormat("en-US");

const dateFormat = new Intl.DateTimeFormat("ar-SY-u-nu-latn", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Damascus",
});

const timeFormat = new Intl.DateTimeFormat("ar-SY-u-nu-latn", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Damascus",
});

function formatMoney(value: number) {
  return numberFormat.format(value);
}

function buildHref(status: string, query: string) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (query) params.set("q", query);
  const suffix = params.toString();
  return suffix ? `/admin?${suffix}` : "/admin";
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (!(await isAdmin())) {
    return <LoginGate />;
  }

  const params = await searchParams;
  const rawStatus = typeof params.status === "string" ? params.status : "";
  const status = ORDER_STATUSES.includes(rawStatus as OrderStatus)
    ? rawStatus
    : "";
  const query = typeof params.q === "string" ? params.q.trim() : "";

  const allOrders = listOrders();
  const orders = listOrders({ status, query });
  const stats = getOrderStats();

  const counts = allOrders.reduce<Record<string, number>>((acc, order) => {
    acc[order.status] = (acc[order.status] ?? 0) + 1;
    return acc;
  }, {});

  const hasFilters = Boolean(status || query);

  return (
    <>
      <AdminHeader live />

      <div className="m-admin-shell">
        <div className="m-admin-hero">
          <div className="m-admin-hero__text">
            <span className="m-admin-hero__eyebrow">MOUNES SWEETS · ADMIN</span>
            <h1>طلبات الزبائن</h1>
            <p>تابع الطلبات الواردة، غيّر حالتها، وتواصل مع الزبائن مباشرة.</p>
          </div>

          <Link href="/menu" className="m-admin-btn m-admin-btn--gold">
            فتح المنيو
          </Link>
        </div>

        {usingDemoPassword() ? (
          <div className="m-admin-warning" role="note">
            <span aria-hidden="true">⚠️</span>
            <div>
              <strong>كلمة المرور الافتراضية مستخدمة.</strong> عيّن{" "}
              <code>ADMIN_PASSWORD</code> أو <code>ADMIN_PASSWORD_HASH</code> في
              ملف البيئة قبل نشر الموقع.
            </div>
          </div>
        ) : null}

        <section className="m-admin-stats" aria-label="ملخص الطلبات">
          <div className="m-admin-stat">
            <span className="m-admin-stat__label">إجمالي الطلبات</span>
            <span className="m-admin-stat__value">
              {formatMoney(stats.totalOrders)}
            </span>
          </div>

          <div className="m-admin-stat m-admin-stat--accent">
            <span className="m-admin-stat__label">بانتظار التأكيد</span>
            <span className="m-admin-stat__value">
              {formatMoney(stats.newOrders)}
            </span>
          </div>

          <div className="m-admin-stat">
            <span className="m-admin-stat__label">إيرادات اليوم</span>
            <span className="m-admin-stat__value">
              {formatMoney(stats.todayRevenue)}
              <small>ل.س</small>
            </span>
          </div>

          <div className="m-admin-stat">
            <span className="m-admin-stat__label">إجمالي الإيرادات</span>
            <span className="m-admin-stat__value">
              {formatMoney(stats.totalRevenue)}
              <small>ل.س</small>
            </span>
          </div>
        </section>

        <div className="m-admin-filters">
          <nav className="m-admin-chips" aria-label="تصفية حسب الحالة">
            <Link
              href={buildHref("", query)}
              className={`m-admin-chip${status ? "" : " m-admin-chip--active"}`}
            >
              الكل <b>{formatMoney(allOrders.length)}</b>
            </Link>

            {ORDER_STATUSES.map((item) => (
              <Link
                key={item}
                href={buildHref(item, query)}
                className={`m-admin-chip${
                  status === item ? " m-admin-chip--active" : ""
                }`}
              >
                {STATUS_LABELS[item]} <b>{formatMoney(counts[item] ?? 0)}</b>
              </Link>
            ))}
          </nav>

          <form className="m-admin-search" action="/admin" method="get">
            {status ? <input type="hidden" name="status" value={status} /> : null}
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="ابحث برقم الطلب، الاسم، أو الهاتف..."
              aria-label="بحث في الطلبات"
            />
            <button type="submit">بحث</button>
          </form>
        </div>

        <section className="m-admin-panel" aria-label="قائمة الطلبات">
          <div className="m-admin-panel__head">
            <h2>{hasFilters ? "نتائج البحث" : "أحدث الطلبات"}</h2>
            <span>{formatMoney(orders.length)} طلب</span>
          </div>

          {orders.length === 0 ? (
            <div className="m-admin-empty">
              <div className="m-admin-empty__icon" aria-hidden="true">
                <svg
                  width="26"
                  height="26"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>

              <h3>{hasFilters ? "لا توجد طلبات مطابقة" : "لسا ما وصل ولا طلب"}</h3>
              <p>
                {hasFilters
                  ? "جرّب تغيير الحالة أو كلمة البحث."
                  : "بمجرد ما يرسل زبون طلباً من صفحة الدفع، رح يظهر هون مباشرة."}
              </p>

              {hasFilters ? (
                <Link href="/admin" className="m-admin-btn m-admin-btn--sm">
                  مسح التصفية
                </Link>
              ) : (
                <Link href="/menu" className="m-admin-btn m-admin-btn--sm">
                  تجربة الطلب من المنيو
                </Link>
              )}
            </div>
          ) : (
            <table className="m-admin-table">
              <thead>
                <tr>
                  <th scope="col">رقم الطلب</th>
                  <th scope="col">التاريخ</th>
                  <th scope="col">الزبون</th>
                  <th scope="col">الهاتف</th>
                  <th scope="col">القطع</th>
                  <th scope="col">الإجمالي</th>
                  <th scope="col">الحالة</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td data-label="رقم الطلب" className="m-admin-cell--wide">
                      <span className="m-admin-order-id">
                        <Link href={`/admin/orders/${order.id}`}>
                          {order.id}
                        </Link>
                      </span>
                    </td>

                    <td data-label="التاريخ">
                      <time dateTime={order.createdAt}>
                        {dateFormat.format(new Date(order.createdAt))}
                        <small>
                          {timeFormat.format(new Date(order.createdAt))}
                        </small>
                      </time>
                    </td>

                    <td data-label="الزبون">
                      <span className="m-admin-customer">
                        <strong>{order.customerName}</strong>
                        <span>{order.itemsCount} قطعة</span>
                      </span>
                    </td>

                    <td data-label="الهاتف" className="m-admin-phone">
                      <a href={`tel:${order.customerPhone}`}>
                        {order.customerPhone}
                      </a>
                    </td>

                    <td data-label="القطع">{order.itemsCount}</td>

                    <td data-label="الإجمالي" className="m-admin-total">
                      {formatMoney(order.total)} <small>ل.س</small>
                    </td>

                    <td data-label="الحالة">
                      <StatusCell order={order} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <p className="m-admin-footer">
          حلويات مؤنس · لوحة الإدارة · جميع الطلبات محفوظة على الخادم
        </p>
      </div>

      <AdminAutoRefresh />
    </>
  );
}

function StatusCell({ order }: { order: Order }) {
  return (
    <div className="m-admin-status-cell">
      <span className={`m-admin-status m-admin-status--${order.status}`}>
        {STATUS_LABELS[order.status]}
      </span>

      <form action={updateStatusAction} className="m-admin-status-form">
        <input type="hidden" name="id" value={order.id} />
        <select
          name="status"
          defaultValue={order.status}
          className="m-admin-select"
          aria-label={`تغيير حالة الطلب ${order.id}`}
        >
          {ORDER_STATUSES.map((item) => (
            <option key={item} value={item}>
              {STATUS_LABELS[item]}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="m-admin-btn m-admin-btn--sm m-admin-btn--ghost"
        >
          حفظ
        </button>
      </form>
    </div>
  );
}
