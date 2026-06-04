import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Mock database - shared with signup
const users: Record<string, any> = (global as any).lovegiftUsers || {};
(global as any).lovegiftUsers = users;

const JWT_SECRET = process.env.NEXTAUTH_SECRET || "test-secret";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "E-mail və şifrə tələb olunur" },
        { status: 400 }
      );
    }

    const user = users[email];
    if (!user) {
      return NextResponse.json(
        { error: "E-mail yox və ya şifrə yanlışdır" },
        { status: 401 }
      );
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return NextResponse.json(
        { error: "E-mail yox və ya şifrə yanlışdır" },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { userId: user.id, email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Giriş uğursuz oldu" },
      { status: 500 }
    );
  }
}
