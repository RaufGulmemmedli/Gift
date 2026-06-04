import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { createDefaultContent } from "@/lib/site-content";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || "test-secret";
const sites: Record<string, any> = (global as any).lovegiftSites || {};
(global as any).lovegiftSites = sites;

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

export async function POST(req: NextRequest) {
  const decoded = verifyToken(req);
  if (!decoded) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { templateId, siteUsername, title } = await req.json();

    if (!templateId || !siteUsername || !title) {
      return NextResponse.json(
        { error: "Bütün sahələr tələb olunur" },
        { status: 400 }
      );
    }

    // Check if username is already taken
    if (Object.values(sites).some((s: any) => s.siteUsername === siteUsername)) {
      return NextResponse.json(
        { error: "Bu URL artıq istifadə olunur" },
        { status: 400 }
      );
    }

    const siteId = uuidv4();
    const newSite = {
      id: siteId,
      userId: decoded.userId,
      templateId,
      siteUsername,
      title,
      description: "",
      isPublished: false,
      content: createDefaultContent(templateId, title),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    sites[siteId] = newSite;

    return NextResponse.json({ site: newSite });
  } catch (error) {
    console.error("Site creation error:", error);
    return NextResponse.json(
      { error: "Sayt yaradılmadı" },
      { status: 500 }
    );
  }
}
