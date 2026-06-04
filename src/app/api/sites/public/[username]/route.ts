import { NextRequest, NextResponse } from "next/server";

const g = global as typeof globalThis & {
  lovegiftSites?: Record<string, unknown>;
};
const sites: Record<string, unknown> = g.lovegiftSites || {};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const site = Object.values(sites).find(
    (s: unknown) =>
      (s as { siteUsername?: string; isPublished?: boolean }).siteUsername ===
        username &&
      (s as { isPublished?: boolean }).isPublished
  );

  if (!site) {
    return NextResponse.json({ error: "Sayt tapılmadı" }, { status: 404 });
  }

  const { password, ...publicSite } = site as {
    password?: string;
    [key: string]: unknown;
  };

  return NextResponse.json({
    site: publicSite,
    hasPassword: Boolean(password),
  });
}
