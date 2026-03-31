import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const ADMIN = {
    email: "masteradmin",
    password: "admin123",
  };

  if (email === ADMIN.email && password === ADMIN.password) {
    return NextResponse.json({ success: true });
  }

  return NextResponse.json(
    { error: "Invalid credentials" },
    { status: 401 }
  );
}