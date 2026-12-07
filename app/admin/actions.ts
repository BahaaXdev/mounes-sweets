"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  allowAttempt,
  clearFailures,
  clientKey,
  createSession,
  destroySession,
  recordFailure,
  requireAdmin,
  verifyPassword,
} from "@/app/lib/admin-auth";
import {
  deleteOrder,
  setOrderStatus,
  type OrderStatus,
  ORDER_STATUSES,
} from "@/app/lib/db";

export type LoginState = { error?: string } | undefined;

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  const key = await clientKey();

  if (!allowAttempt(key)) {
    return {
      error: "محاولات دخول كثيرة. انتظر 10 دقائق ثم حاول مرة أخرى.",
    };
  }

  if (!password) {
    return { error: "أدخل كلمة المرور." };
  }

  if (!verifyPassword(password)) {
    recordFailure(key);
    return { error: "كلمة المرور غير صحيحة." };
  }

  clearFailures(key);
  await createSession();
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

export async function updateStatusAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as OrderStatus;

  if (!id || !ORDER_STATUSES.includes(status)) {
    return;
  }

  setOrderStatus(id, status);

  revalidatePath("/admin");
  revalidatePath("/admin/orders/[id]", "page");
}

export async function deleteOrderAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  deleteOrder(id);

  revalidatePath("/admin");
  revalidatePath("/admin/orders/[id]", "page");

  const back = String(formData.get("back") ?? "");
  if (back === "detail") {
    redirect("/admin");
  }
}
