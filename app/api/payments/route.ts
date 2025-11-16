// app/api/payments/route.ts - FIXED (if you have this)
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/mockDb";

export async function GET() {
  try {
    return NextResponse.json(db.payments);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch payments" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { amount, note } = await request.json();

    if (!amount) {
      return NextResponse.json(
        { error: "Amount is required" },
        { status: 400 }
      );
    }

    const newPayment = {
      id: Math.random().toString(36).substr(2, 9),
      amount,
      note: note || "Maintenance Payment",
      date: new Date().toISOString(),
    };

    db.payments.unshift(newPayment);
    return NextResponse.json(newPayment);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create payment" },
      { status: 500 }
    );
  }
}
