import { NextResponse } from "next/server";

const SYSTEM_CONTEXT = `You are Everymedia AI, the assistant for a digital consultancy called Everymedia.
When a user asks about the company or company history, return slug "/about-us".
When a user asks how to contact the agency or reach the team, return slug "/contact-us".
When a user asks about services, return slug "/services".
When a user asks about case studies or work, return slug "/" if there is no dedicated slug.
When a user asks to go to home page or main page, return slug "/".
Always respond with valid JSON only, with these keys: answer, slug.
If the query does not require redirecting to a page, set slug to null.
Example output:
{"answer":"Everymedia is a digital consultancy...","slug":"/about-us"}`;

async function parseJsonResponse(text) {
  try {
    const json = JSON.parse(text.trim());
    return {
      answer: json.answer || null,
      slug:
        typeof json.slug === "string" && json.slug.length > 0
          ? json.slug
          : null,
    };
  } catch (error) {
    return { answer: text, slug: null };
  }
}

export async function POST(request) {
  const { query } = await request.json();
  if (!query || typeof query !== "string") {
    return NextResponse.json({
      answer: "Please ask a question about Everymedia.",
      slug: null,
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    const fallbackSlug = query.toLowerCase().includes("contact")
      ? "/contact-us"
      : query.toLowerCase().includes("about")
        ? "/about-us"
        : query.toLowerCase().includes("home")
          ? "/"
          : null;

    return NextResponse.json({
      answer: fallbackSlug
        ? "I can take you there now."
        : "I am Everymedia AI and I can help you learn more about our services and agency.",
      slug: fallbackSlug,
    });
  }

  const payload = {
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: SYSTEM_CONTEXT },
      { role: "user", content: query },
    ],
    temperature: 0.2,
    max_tokens: 500,
  };

  const apiResponse = await fetch(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify(payload),
    },
  );

  const data = await apiResponse.json();
  const text = data?.choices?.[0]?.message?.content || "";
  const parsed = await parseJsonResponse(text);

  return NextResponse.json(parsed);
}
