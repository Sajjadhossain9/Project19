import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, service, message } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone required" }, { status: 400 });
    }

    await db.insert(leads).values({
      name: name.slice(0, 150),
      email: email?.slice(0, 200),
      phone: phone.slice(0, 50),
      service: service?.slice(0, 100),
      message: message?.slice(0, 2000),
      source: "website",
    });

    return NextResponse.json({ success: true, message: "Thank you! We'll contact you within 2 hours." });
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}