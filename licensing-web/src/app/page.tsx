export default function Home() {
  return (
    <main className="card">
      <h2>دخول العميل</h2>
      <p><small>ادخل يوزر التلجرام + كلمة المرور اللي يعطيك إياها الأدمن.</small></p>

      <form action="/api/login" method="post" className="row">
        <input name="tgUsername" placeholder="@username" required />
        <input name="password" placeholder="Password" type="password" required />
        <button type="submit">دخول</button>
      </form>

      <hr />

      <p><a href="/status">عرض حالة الاشتراك</a></p>
      <p><a href="/admin">دخول الأدمن</a></p>
    </main>
  );
}
