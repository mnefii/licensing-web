import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { verifyAdminToken, COOKIE_NAMES } from "@/lib/auth";
import { getCookieFromHeader } from "@/lib/cookies";

export async function POST(req: Request) {
  const adminToken = getCookieFromHeader(req.headers.get("cookie"), COOKIE_NAMES.ADMIN_COOKIE);
  if (!verifyAdminToken(adminToken)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const form = await req.formData();
  const tgUsername = String(form.get("tgUsername") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (!tgUsername || !password) {
    return NextResponse.redirect(new URL("/admin/dashboard?e=missing", req.url), { status: 302 });
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const now = new Date();
  const endsAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  // create user + license in transaction (if user exists, update password and add new license)
  await prisma.$transaction(async (tx) => {
    const user = await tx.appUser.upsert({
      where: { tgUsername },
      update: { passwordHash },
      create: { tgUsername, passwordHash },
    });

    await tx.license.create({
      data: {
        userId: user.id,
        startsAt: now,
        endsAt,
        status: "ACTIVE",
      },
    });
  });

  return NextResponse.redirect(new URL("/admin/dashboard?ok=1", req.url), { status: 302 });
}
