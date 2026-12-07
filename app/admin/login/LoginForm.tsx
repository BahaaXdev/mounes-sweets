"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    loginAction,
    undefined,
  );

  return (
    <form action={action}>
      <div className="m-admin-field">
        <label htmlFor="admin-password">كلمة المرور</label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          required
          autoFocus
          dir="ltr"
          style={{ textAlign: "right" }}
        />
      </div>

      {state?.error ? (
        <p className="m-admin-login__error" role="alert">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        className="m-admin-login__submit"
        disabled={pending}
      >
        {pending ? "جارٍ التحقق..." : "دخول إلى اللوحة"}
      </button>
    </form>
  );
}
