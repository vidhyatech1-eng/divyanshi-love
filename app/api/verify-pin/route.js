import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { pin } = await request.json();
    const secretPin = process.env.LOVE_PIN ?? "1412";

    if (typeof pin !== "string" || pin.length !== 4) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    return NextResponse.json({ ok: pin === secretPin });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
