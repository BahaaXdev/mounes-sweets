import { NextResponse } from "next/server";
import { products } from "@/app/data";
import { createOrder, type OrderItem } from "@/app/lib/db";

const PAYMENT_METHODS = new Set(["cash", "bank_transfer"]);
const MAX_QUANTITY = 99;
const MAX_ITEMS = 40;

type IncomingItem = { id?: unknown; quantity?: unknown };

const submissions = new Map<string, { count: number; resetAt: number }>();
const MAX_SUBMISSIONS = 15;
const WINDOW_MS = 60 * 60 * 1000;

function allowSubmission(key: string) {
  const now = Date.now();
  const entry = submissions.get(key);

  if (!entry || entry.resetAt < now) {
    submissions.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= MAX_SUBMISSIONS) return false;
  entry.count += 1;
  return true;
}

function clean(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const key =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (!allowSubmission(key)) {
    return NextResponse.json(
      { ok: false, error: "تم إرسال عدد كبير من الطلبات. حاول لاحقاً." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "صيغة الطلب غير صحيحة." },
      { status: 400 },
    );
  }

  const payload = body as {
    customer?: Record<string, unknown>;
    items?: IncomingItem[];
    paymentMethod?: unknown;
  };

  const customer = payload.customer ?? {};
  const name = clean(customer.name, 80);
  const phone = clean(customer.phone, 30);
  const address = clean(customer.address, 400);
  const notes = clean(customer.notes, 400);
  const paymentMethod = clean(payload.paymentMethod, 30);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "الاسم مطلوب." },
      { status: 400 },
    );
  }

  if (phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json(
      { ok: false, error: "رقم الهاتف غير صحيح." },
      { status: 400 },
    );
  }

  if (address.length < 5) {
    return NextResponse.json(
      { ok: false, error: "العنوان التفصيلي مطلوب." },
      { status: 400 },
    );
  }

  if (!PAYMENT_METHODS.has(paymentMethod)) {
    return NextResponse.json(
      { ok: false, error: "طريقة الدفع غير مدعومة." },
      { status: 400 },
    );
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    return NextResponse.json(
      { ok: false, error: "السلة فارغة." },
      { status: 400 },
    );
  }

  if (payload.items.length > MAX_ITEMS) {
    return NextResponse.json(
      { ok: false, error: "عدد المنتجات في الطلب كبير جداً." },
      { status: 400 },
    );
  }

  const items: OrderItem[] = [];

  for (const raw of payload.items) {
    const id = Number(raw?.id);
    const quantity = Math.floor(Number(raw?.quantity));

    if (!Number.isInteger(id) || !Number.isInteger(quantity)) {
      return NextResponse.json(
        { ok: false, error: "بيانات عنصر في السلة غير صحيحة." },
        { status: 400 },
      );
    }

    if (quantity < 1 || quantity > MAX_QUANTITY) {
      return NextResponse.json(
        { ok: false, error: "الكمية المطلوبة غير متاحة." },
        { status: 400 },
      );
    }

    const product = products.find((item) => item.id === id);
    if (!product) {
      return NextResponse.json(
        { ok: false, error: "أحد المنتجات لم يعد متوفراً." },
        { status: 400 },
      );
    }

    const existing = items.find((item) => item.id === id);
    if (existing) {
      existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + quantity);
      continue;
    }

    items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    });
  }

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  try {
    const order = createOrder({
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      notes,
      paymentMethod,
      items,
      total,
    });

    return NextResponse.json({
      ok: true,
      order: {
        id: order.id,
        total: order.total,
        itemsCount: order.itemsCount,
      },
    });
  } catch (error) {
    console.error("Failed to create order", error);
    return NextResponse.json(
      { ok: false, error: "تعذر تسجيل الطلب. حاول مرة أخرى." },
      { status: 500 },
    );
  }
}
