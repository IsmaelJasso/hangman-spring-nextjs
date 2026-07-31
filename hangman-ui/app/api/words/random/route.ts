import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Inside Docker Compose, Next.js talks directly to the Java container name!
    const res = await fetch("http://hangman-api:8080/api/words/random", {
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Backend returned status ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Next.js API Route Error:", error);
    return NextResponse.json(
      { error: "Failed to connect to Java backend inside Docker." },
      { status: 500 }
    );
  }
}