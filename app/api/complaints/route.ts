// app/api/complaints/route.ts - FIXED (if you have this)
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/mockDb";

export async function GET() {
  try {
    return NextResponse.json(db.complaints);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch complaints" },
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

    const newComplaint = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      body,
      status: "Pending" as const,
      date: new Date().toISOString(),
    };

    db.complaints.unshift(newComplaint);
    return NextResponse.json(newComplaint);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create complaint" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { id, status } = await request.json();

    if (!id || !status) {
      return NextResponse.json(
        { error: "ID and status are required" },
        { status: 400 }
      );
    }

    const complaint = db.complaints.find((c) => c.id === id);
    if (!complaint) {
      return NextResponse.json(
        { error: "Complaint not found" },
        { status: 404 }
      );
    }

    complaint.status = status;
    return NextResponse.json(complaint);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update complaint" },
      { status: 500 }
    );
  }
}
