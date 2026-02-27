import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyAdminToken, COOKIE_NAMES } from "@/lib/auth";

export default async function AdminDashboard() {
  const token = cookies().get(COOKIE_NAMES.ADMIN_COOKIE)?.value;
  if (!verifyAdminToken(token)) {
    return (
      <main className="card">
        <h2>لوحة الأدمن</h2>
        <p>غير مصرح.</p>
        <p><a href="/admin">تسجيل دخول</a></p>
      </main>
    );
  }

  const users = await prisma.appUser.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    include: { licenses: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  return (
    <main className="card">
      <h2>لوحة الأدمن</h2>

      <div className="card" style={{marginTop:12}}>
        <h3>إنشاء عميل (تفعيل شهر)</h3>
        <p><small>ينشئ حساب للعميل + اشتراك 30 يوم. (تقدر تمدد من API لاحقًا)</small></p>
        <form action="/api/admin/users/create" method="post" className="row">
          <input name="tgUsername" placeholder="@telegram_username" required />
          <input name="password" placeholder="Password للعميل" required />
          <button type="submit">إنشاء</button>
        </form>
      </div>

      <hr />
      <h3>آخر العملاء</h3>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%", borderCollapse:"collapse"}}>
          <thead>
            <tr>
              <th style={{textAlign:"left", borderBottom:"1px solid #eee", padding:"8px"}}>Telegram</th>
              <th style={{textAlign:"left", borderBottom:"1px solid #eee", padding:"8px"}}>Ends</th>
              <th style={{textAlign:"left", borderBottom:"1px solid #eee", padding:"8px"}}>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => {
              const lic = u.licenses[0];
              const ends = lic ? new Date(lic.endsAt).toLocaleString() : "-";
              const st = lic ? lic.status : "-";
              return (
                <tr key={u.id}>
                  <td style={{padding:"8px", borderBottom:"1px solid #f3f3f3"}}>{u.tgUsername}</td>
                  <td style={{padding:"8px", borderBottom:"1px solid #f3f3f3"}}>{ends}</td>
                  <td style={{padding:"8px", borderBottom:"1px solid #f3f3f3"}}>{st}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <form action="/api/admin/logout" method="post" style={{marginTop:12}}>
        <button type="submit" className="secondary">تسجيل خروج</button>
      </form>

      <p style={{marginTop:12}}><a href="/">الرجوع</a></p>
    </main>
  );
}
