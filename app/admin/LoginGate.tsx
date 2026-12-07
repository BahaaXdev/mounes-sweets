import Link from "next/link";
import { usingDemoPassword } from "@/app/lib/admin-auth";
import LoginForm from "./login/LoginForm";

/**
 * Full-screen login card.
 * Used by /admin/login and as a safety net when a protected page is rendered
 * without a valid session (instead of surfacing an error page).
 */
export default function LoginGate() {
  return (
    <main className="m-admin-login">
      <div className="m-admin-login__card">
        <div className="m-admin-login__mark" aria-hidden="true">
          م
        </div>

        <h1>لوحة التحكم</h1>
        <p>أدخل كلمة المرور للوصول إلى طلبات حلويات مؤنس.</p>

        <LoginForm />

        {usingDemoPassword() ? (
          <p
            className="m-admin-login__error"
            style={{
              marginTop: "1rem",
              marginBottom: 0,
              borderColor: "rgba(216, 168, 78, 0.35)",
              background: "rgba(216, 168, 78, 0.09)",
              color: "#ffe6b0",
            }}
          >
            كلمة المرور الافتراضية للتجربة: <strong>mounes2026</strong>
            <br />
            عيّن <code>ADMIN_PASSWORD</code> قبل النشر.
          </p>
        ) : null}

        <Link href="/" className="m-admin-login__back">
          ← العودة إلى الموقع
        </Link>
      </div>
    </main>
  );
}
