import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyUserToken, COOKIE_NAMES } from "@/lib/auth";

export default async function StatusPage() {
  const token = cookies().get(COOKIE_NAMES.USER_COOKIE)?.value;
  const payload = verifyUserToken(token);

  if (!payload) {
    return (
      <main className="card">
        <h2>حالة الاشتراك</h2>
        <p>لا يوجد تسجيل دخول.</p>
        <p><a href="/">الرجوع</a></p>
      </main>
    );
  }

  const user = await prisma.appUser.findUnique({
    where: { id: payload.userId },
    include: { licenses: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  const lic = user?.licenses?.[0];
  const now = new Date();

  let status = "غير معروف";
  if (!lic) status = "لا يوجد اشتراك";
  else if (lic.status === "REVOKED") status = "موقوف";
  else if (new Date(lic.endsAt) < now) status = "منتهي";
  else status = "فعال";

  return (
    <main className="card">
      <h2>حالة الاشتراك</h2>
      <p>المستخدم: <b>{user?.tgUsername}</b></p>
      <p>الحالة: <b>{status}</b></p>
      {lic && <p>ينتهي: <b>{new Date(lic.endsAt).toLocaleString()}</b></p>}
      <form action="/api/logout" method="post">
        <button type="submit" className="secondary">تسجيل خروج</button>
      </form>
      <p style={{marginTop:12}}><a href="/">الرجوع</a></p>
    </main>
  );
}
