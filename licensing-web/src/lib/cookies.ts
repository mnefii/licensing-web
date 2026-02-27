export function getCookieFromHeader(cookieHeader: string | null, key: string): string | undefined {
  if (!cookieHeader) return undefined;
  const match = cookieHeader.match(new RegExp(`${key}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}
