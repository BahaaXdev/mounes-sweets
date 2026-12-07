"use client";

import { deleteOrderAction } from "../../actions";

export default function DeleteOrderButton({ id }: { id: string }) {
  return (
    <form
      action={deleteOrderAction}
      onSubmit={(event) => {
        if (!window.confirm("هل أنت متأكد من حذف هذا الطلب نهائياً؟")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="back" value="detail" />
      <button
        type="submit"
        className="m-admin-btn m-admin-btn--danger m-admin-btn--sm"
      >
        حذف الطلب
      </button>
    </form>
  );
}
