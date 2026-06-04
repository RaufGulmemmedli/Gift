import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Mock database
const users: Record<string, any> = (global as any).lovegiftUsers || {};
(global as any).lovegiftUsers = users;

const JWT_SECRET = process.env.NEXTAUTH_SECRET || "test-secret";

export async function POST(req: NextRequest) {
  try {
    const { email, password, name } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "E-mail və şifrə tələb olunur" },
        { status: 400 }
      );
    }

    if (users[email]) {
      return NextResponse.json(
        { error: "Bu e-mail artıq istifadə olunur" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `user_${Date.now()}`;

    users[email] = {
      id: userId,
      email,
      password: hashedPassword,
      name: name || email.split("@")[0],
      createdAt: new Date(),
    };

    const token = jwt.sign(
      { userId, email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return NextResponse.json({
      token,
      user: {
        id: userId,
        email,
        name: users[email].name,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Qeydiyyat uğursuz oldu" },
      { status: 500 }
    );
  }
}
