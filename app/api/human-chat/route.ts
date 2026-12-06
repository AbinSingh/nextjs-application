
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Read the HTTP request body
    const body = await request.json();

    // Extract user message
    const message: string = body.message;

    // Validate input
    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Process the message
    console.log("Human chat received:", message);

    // Default response
    const reply = "Hello! How are you?";

    // Send HTTP response
    return NextResponse.json({
      reply: reply,
      sender: "human"
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
