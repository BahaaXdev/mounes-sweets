import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

export type OrderStatus =
  | "new"
  | "confirmed"
  | "preparing"
  | "delivering"
  | "done"
  | "cancelled";

export type OrderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  notes: string;
  paymentMethod: string;
  itemsCount: number;
  total: number;
  items: OrderItem[];
};

export type NewOrder = {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  notes: string;
  paymentMethod: string;
  items: OrderItem[];
  total: number;
};

export type OrderStats = {
  totalOrders: number;
  newOrders: number;
  totalRevenue: number;
  todayRevenue: number;
  todayOrders: number;
};

export const ORDER_STATUSES: OrderStatus[] = [
  "new",
  "confirmed",
  "preparing",
  "delivering",
  "done",
  "cancelled",
];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "جديد",
  confirmed: "مؤكد",
  preparing: "قيد التحضير",
  delivering: "قيد التوصيل",
  done: "مكتمل",
  cancelled: "ملغى",
};

/** Statuses that count towards revenue. */
const REVENUE_STATUSES: OrderStatus[] = ["confirmed", "preparing", "delivering", "done"];

let database: DatabaseSync | null = null;

function getDataDir() {
  return process.env.MOUNES_DATA_DIR || path.join(process.cwd(), "data");
}

function getDb(): DatabaseSync {
  if (database) return database;

  const dir = getDataDir();
  fs.mkdirSync(dir, { recursive: true });

  database = new DatabaseSync(path.join(dir, "mounes.db"));
  database.exec("PRAGMA journal_mode = WAL;");
  database.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      customer_address TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      payment_method TEXT NOT NULL,
      items_count INTEGER NOT NULL,
      total INTEGER NOT NULL,
      items_json TEXT NOT NULL
    );
  `);
  database.exec(
    "CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC);",
  );

  return database;
}

function rowToOrder(row: Record<string, unknown>): Order {
  return {
    id: String(row.id),
    createdAt: String(row.created_at),
    status: String(row.status) as OrderStatus,
    customerName: String(row.customer_name),
    customerPhone: String(row.customer_phone),
    customerAddress: String(row.customer_address),
    notes: String(row.notes ?? ""),
    paymentMethod: String(row.payment_method),
    itemsCount: Number(row.items_count),
    total: Number(row.total),
    items: JSON.parse(String(row.items_json)) as OrderItem[],
  };
}

function newOrderId(): string {
  return `MS-${String(Math.floor(100000 + Math.random() * 900000))}`;
}

export function createOrder(input: NewOrder): Order {
  const db = getDb();
  const insert = db.prepare(`
    INSERT INTO orders (
      id, created_at, status, customer_name, customer_phone,
      customer_address, notes, payment_method, items_count, total, items_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const itemsCount = input.items.reduce((sum, item) => sum + item.quantity, 0);
  const createdAt = new Date().toISOString();
  const itemsJson = JSON.stringify(input.items);

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const id = newOrderId();
    try {
      insert.run(
        id,
        createdAt,
        "new",
        input.customerName,
        input.customerPhone,
        input.customerAddress,
        input.notes,
        input.paymentMethod,
        itemsCount,
        input.total,
        itemsJson,
      );

      return {
        id,
        createdAt,
        status: "new",
        customerName: input.customerName,
        customerPhone: input.customerPhone,
        customerAddress: input.customerAddress,
        notes: input.notes,
        paymentMethod: input.paymentMethod,
        itemsCount,
        total: input.total,
        items: input.items,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!message.includes("UNIQUE")) throw error;
    }
  }

  throw new Error("Could not allocate an order number.");
}

export function listOrders(options?: {
  status?: string;
  query?: string;
}): Order[] {
  const db = getDb();
  const where: string[] = [];
  const params: string[] = [];

  if (options?.status && ORDER_STATUSES.includes(options.status as OrderStatus)) {
    where.push("status = ?");
    params.push(options.status);
  }

  if (options?.query) {
    where.push(
      "(id LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ? OR customer_address LIKE ?)",
    );
    const like = `%${options.query}%`;
    params.push(like, like, like, like);
  }

  const sql = `
    SELECT * FROM orders
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
    ORDER BY created_at DESC
  `;

  return db
    .prepare(sql)
    .all(...params)
    .map(rowToOrder);
}

export function getOrder(id: string): Order | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
  return row ? rowToOrder(row) : null;
}

export function setOrderStatus(id: string, status: OrderStatus): boolean {
  const db = getDb();
  const result = db
    .prepare("UPDATE orders SET status = ? WHERE id = ?")
    .run(status, id);
  return Number(result.changes) > 0;
}

export function deleteOrder(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM orders WHERE id = ?").run(id);
  return Number(result.changes) > 0;
}

export function getOrderStats(): OrderStats {
  const orders = listOrders();
  const todayPrefix = new Date().toISOString().slice(0, 10);

  let totalRevenue = 0;
  let todayRevenue = 0;
  let todayOrders = 0;
  let newOrders = 0;

  for (const order of orders) {
    if (order.status === "new") newOrders += 1;
    if (!REVENUE_STATUSES.includes(order.status)) continue;

    totalRevenue += order.total;
    if (order.createdAt.slice(0, 10) === todayPrefix) {
      todayRevenue += order.total;
      todayOrders += 1;
    }
  }

  return {
    totalOrders: orders.length,
    newOrders,
    totalRevenue,
    todayRevenue,
    todayOrders,
  };
}
