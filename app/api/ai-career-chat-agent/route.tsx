import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_KEY || "");

export async function POST(req: Request) {
  try {
    const { userInput } = await req.json();

    if (!userInput) {
      return NextResponse.json(
        { error: "userInput is required" },
        { status: 400 }
      );
    }

    if (!process.env.GOOGLE_AI_KEY) {
      return NextResponse.json(
        { response: "AI service not configured. Please add GOOGLE_AI_KEY to your environment." },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const systemPrompt = `You are a career assistant AI helping with resume tips, cover letters, career advice, roadmaps, and interview preparation. 
Keep responses concise, professional, and actionable. Format with bullet points when appropriate.`;

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${systemPrompt}\n\nUser question: ${userInput}`,
            },
          ],
        },
      ],
    });

    const response =
      result.response.text() ||
      "I could not generate a response. Please try again.";

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { response: "Sorry, I encountered an error. Please try again." },
      { status: 500 }
    );
  }
}
