import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { isAdmin } from "@/app/lib/admin-auth";
import {
  ORDER_STATUSES,
  STATUS_LABELS,
  getOrder,
  type OrderStatus,
} from "@/app/lib/db";
import AdminHeader from "../../AdminHeader";
import LoginGate from "../../LoginGate";
import { updateStatusAction } from "../../actions";
import DeleteOrderButton from "./DeleteOrderButton";

export const metadata: Metadata = {
  title: "تفاصيل الطلب",
  robots: { index: false, follow: false },
};

export const instant = false;

const numberFormat = new Intl.NumberFormat("en-US");

const dateFormat = new Intl.DateTimeFormat("ar-SY-u-nu-latn", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "Asia/Damascus",
});

const PAYMENT_LABELS: Record<string, string> = {
  cash: "نقداً عند الاستلام",
  bank_transfer: "تحويل بنكي",
};

function whatsappNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00963")) return digits.slice(2);
  if (digits.startsWith("963")) return digits;
  if (digits.startsWith("0")) return `963${digits.slice(1)}`;
  return digits;
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();

  if (!(await isAdmin())) {
    return <LoginGate />;
  }

  const { id } = await params;
  const order = getOrder(id);

  if (!order) {
    notFound();
  }

  return (
    <>
      <AdminHeader />

      <div className="m-admin-shell">
        <Link href="/admin" className="m-admin-back">
          → العودة إلى الطلبات
        </Link>

        <div className="m-admin-hero">
          <div className="m-admin-hero__text">
            <span className="m-admin-hero__eyebrow">ORDER DETAILS</span>
            <h1>الطلب {order.id}</h1>
            <p>{dateFormat.format(new Date(order.createdAt))}</p>
          </div>

          <span className={`m-admin-status m-admin-status--${order.status}`}>
            {STATUS_LABELS[order.status]}
          </span>
        </div>

        <div className="m-admin-detail-grid">
          <div className="m-admin-card">
            <h2>محتويات الطلب</h2>

            <div className="m-admin-items">
              {order.items.map((item) => (
                <div className="m-admin-item" key={item.id}>
                  <img src={item.image} alt={item.name} loading="lazy" />

                  <div className="m-admin-item__main">
                    <strong>{item.name}</strong>
                    <span>
                      {numberFormat.format(item.quantity)} ×{" "}
                      {numberFormat.format(item.price)} ل.س
                    </span>
                  </div>

                  <span className="m-admin-item__price">
                    {numberFormat.format(item.price * item.quantity)} ل.س
                  </span>
                </div>
              ))}
            </div>

            <div className="m-admin-summary">
              <div>
                <span>عدد القطع</span>
                <strong>{numberFormat.format(order.itemsCount)}</strong>
              </div>

              <div>
                <span>طريقة الدفع</span>
                <strong>
                  {PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod}
                </strong>
              </div>

              <div className="m-admin-grand">
                <span>الإجمالي</span>
                <strong>{numberFormat.format(order.total)} ل.س</strong>
              </div>
            </div>
          </div>

          <div>
            <div className="m-admin-card">
              <h2>بيانات الزبون</h2>

              <dl className="m-admin-meta">
                <div>
                  <dt>الاسم</dt>
                  <dd>{order.customerName}</dd>
                </div>

                <div>
                  <dt>الهاتف</dt>
                  <dd className="ltr">
                    <a href={`tel:${order.customerPhone}`}>
                      {order.customerPhone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt>العنوان</dt>
                  <dd>{order.customerAddress}</dd>
                </div>

                <div>
                  <dt>ملاحظات</dt>
                  <dd>
                    {order.notes ? (
                      order.notes
                    ) : (
                      <span style={{ color: "rgba(255,240,189,.3)" }}>
                        لا توجد ملاحظات
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="m-admin-actions">
                <a
                  href={`https://wa.me/${whatsappNumber(order.customerPhone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m-admin-btn m-admin-btn--gold m-admin-btn--sm"
                >
                  واتساب
                </a>

                <a
                  href={`tel:${order.customerPhone}`}
                  className="m-admin-btn m-admin-btn--sm"
                >
                  اتصال
                </a>
              </div>
            </div>

            <div className="m-admin-card" style={{ marginTop: "1rem" }}>
              <h2>تحديث الحالة</h2>

              <form
                action={updateStatusAction}
                className="m-admin-status-form"
                style={{ flexWrap: "wrap" }}
              >
                <input type="hidden" name="id" value={order.id} />
                <select
                  name="status"
                  key={order.status}
                  defaultValue={order.status}
                  className="m-admin-select"
                  aria-label="حالة الطلب"
                  style={{ flex: "1 1 140px" }}
                >
                  {ORDER_STATUSES.map((item: OrderStatus) => (
                    <option key={item} value={item}>
                      {STATUS_LABELS[item]}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="m-admin-btn m-admin-btn--gold m-admin-btn--sm"
                >
                  حفظ الحالة
                </button>
              </form>

              <div className="m-admin-actions">
                <DeleteOrderButton id={order.id} />
              </div>

              <p className="m-admin-note" style={{ marginTop: "1rem" }}>
                حذف الطلب نهائي ولا يمكن التراجع عنه.
              </p>
            </div>
          </div>
        </div>

        <p className="m-admin-footer">حلويات مؤنس · لوحة الإدارة</p>
      </div>
    </>
  );
}
