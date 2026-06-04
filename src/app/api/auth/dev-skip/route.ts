import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || "test-secret";
const DEMO_EMAIL = "demo@lovegift.az";
const DEMO_USER_ID = "dev-demo-user";

const users: Record<string, unknown> =
  (global as typeof globalThis & { lovegiftUsers?: Record<string, unknown> })
    .lovegiftUsers || {};
(
  global as typeof globalThis & { lovegiftUsers?: Record<string, unknown> }
).lovegiftUsers = users;

/** Test mühiti: qeydiyyat olmadan dashboard-a keçid */
export async function POST() {
  if (!users[DEMO_EMAIL]) {
    users[DEMO_EMAIL] = {
      id: DEMO_USER_ID,
      email: DEMO_EMAIL,
      password: "",
      name: "Demo İstifadəçi",
      createdAt: new Date(),
    };
  }

  const token = jwt.sign(
    { userId: DEMO_USER_ID, email: DEMO_EMAIL },
    JWT_SECRET,
    { expiresIn: "30d" }
  );

  return NextResponse.json({
    token,
    user: {
      id: DEMO_USER_ID,
      email: DEMO_EMAIL,
      name: "Demo İstifadəçi",
    },
  });
}
