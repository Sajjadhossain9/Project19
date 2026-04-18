import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  
  // Simple demo auth - in production use proper hashing
  if (email === "admin@wevnix.com" && password === "admin123") {
    const res = NextResponse.json({ success: true });
    res.cookies.set("wevnix_admin", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  }
  
  return NextResponse.json({ error: "Invalid" }, { status: 401 });
}