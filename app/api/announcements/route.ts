// app/api/announcements/route.ts - FIXED (if you have this)
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/mockDb";

export async function GET() {
  try {
    return NextResponse.json(db.announcements);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch announcements" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, body } = await request.json();

    if (!title || !body) {
      return NextResponse.json(
        { error: "Title and body are required" },
        { status: 400 }
      );
    }

    const newAnnouncement = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      body,
      date: new Date().toISOString(),
    };

    db.announcements.unshift(newAnnouncement);
    return NextResponse.json(newAnnouncement);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create announcement" },
      { status: 500 }
    );
  }
}
