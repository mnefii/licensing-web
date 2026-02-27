import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signUserToken, COOKIE_NAMES } from "@/lib/auth";

export async function POST(req: Request) {
  const form = await req.formData();
  const tgUsername = String(form.get("tgUsername") ?? "").trim();
  const password = String(form.get("password") ?? "");

  const user = await prisma.appUser.findUnique({ where: { tgUsername } });
  if (!user) return NextResponse.redirect(new URL("/?e=1", req.url), { status: 302 });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return NextResponse.redirect(new URL("/?e=1", req.url), { status: 302 });

  const token = signUserToken(user.id);
  const res = NextResponse.redirect(new URL("/status", req.url), { status: 302 });
  res.cookies.set(COOKIE_NAMES.USER_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return res;
}
