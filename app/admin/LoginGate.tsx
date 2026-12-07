import Link from "next/link";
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

        <Link href="/" className="m-admin-login__back">
          ← العودة إلى الموقع
        </Link>
      </div>
    </main>
  );
}
