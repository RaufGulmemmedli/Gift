import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || "test-secret";
const sites: Record<string, any> = (global as any).lovegiftSites || {};

function verifyToken(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice(7);
  try {
    return jwt.verify(token, JWT_SECRET) as any;
  } catch {
    return null;
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ siteId: string }> }
) {
  const { siteId } = await params;
  const site = sites[siteId];

  if (!site) {
    return NextResponse.json({ error: "Sayt tapılmadı" }, { status: 404 });
  }

  const decoded = verifyToken(req);
  if (!decoded || decoded.userId !== site.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  return NextResponse.json({ site });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ siteId: string }> }
) {
  const { siteId } = await params;
  const site = sites[siteId];

  if (!site) {
    return NextResponse.json({ error: "Sayt tapılmadı" }, { status: 404 });
  }

  const decoded = verifyToken(req);
  if (!decoded || decoded.userId !== site.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const { content, title, description, isPublished } = await req.json();

    sites[siteId] = {
      ...site,
      content: content || site.content,
      title: title || site.title,
      description: description !== undefined ? description : site.description,
      isPublished: isPublished !== undefined ? isPublished : site.isPublished,
      updatedAt: new Date(),
    };

    return NextResponse.json({ site: sites[siteId] });
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json(
      { error: "Yenilənməsi uğursuz" },
      { status: 500 }
    );
  }
}
