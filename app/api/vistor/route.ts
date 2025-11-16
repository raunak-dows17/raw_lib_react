// app/api/visitor/route.ts - FIXED (if you have this)
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/mockDb";

export async function GET() {
  try {
    return NextResponse.json(db.visitors);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch visitors" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, phone, slot } = await request.json();

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone are required" },
        { status: 400 }
      );
    }

    const newVisitor = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      phone,
      slot: slot || "Morning",
      date: new Date().toISOString(),
    };

    db.visitors.unshift(newVisitor);
    return NextResponse.json(newVisitor);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create visitor pass" },
      { status: 500 }
    );
  }
}
