import jwt from "jsonwebtoken";

const ADMIN_COOKIE = "admin_token";
const USER_COOKIE = "user_token";

export function signAdminToken() {
  return jwt.sign({ role: "admin" }, process.env.JWT_SECRET!, { expiresIn: "12h" });
}

export function verifyAdminToken(token?: string) {
  if (!token) return false;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
    return payload?.role === "admin";
  } catch {
    return false;
  }
}

export function signUserToken(userId: string) {
  return jwt.sign({ role: "user", userId }, process.env.JWT_SECRET!, { expiresIn: "30d" });
}

export function verifyUserToken(token?: string): { userId: string } | null {
  if (!token) return null;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
    if (payload?.role !== "user" || !payload?.userId) return null;
    return { userId: String(payload.userId) };
  } catch {
    return null;
  }
}

export const COOKIE_NAMES = { ADMIN_COOKIE, USER_COOKIE };
