export default function AdminLogin() {
  return (
    <main className="card">
      <h2>دخول الأدمن</h2>
      <form action="/api/admin/login" method="post" className="row">
        <input name="password" placeholder="Admin Password" type="password" required />
        <button type="submit">دخول</button>
      </form>
      <p style={{marginTop:12}}><a href="/">الرجوع</a></p>
    </main>
  );
}
