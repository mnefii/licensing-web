import { NextResponse } from "next/server";
import { COOKIE_NAMES } from "@/lib/auth";

export async function POST(req: Request) {
  const res = NextResponse.redirect(new URL("/", req.url), { status: 302 });
  res.cookies.set(COOKIE_NAMES.USER_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
