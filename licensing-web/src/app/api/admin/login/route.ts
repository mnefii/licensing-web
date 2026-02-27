import { NextResponse } from "next/server";
import { signAdminToken, COOKIE_NAMES } from "@/lib/auth";

export async function POST(req: Request) {
  const form = await req.formData();
  const password = String(form.get("password") ?? "");

  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.redirect(new URL("/admin?e=1", req.url), { status: 302 });
  }

  const token = signAdminToken();
  const res = NextResponse.redirect(new URL("/admin/dashboard", req.url), { status: 302 });
  res.cookies.set(COOKIE_NAMES.ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return res;
}
