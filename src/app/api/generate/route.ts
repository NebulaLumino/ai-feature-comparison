import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { yourProduct, competitors, comparisonCategories, differentiators } = await req.json();
    if (!yourProduct) return NextResponse.json({ error: "Your product name is required." }, { status: 400 });

    const prompt = `You are a product marketing expert. Generate a comprehensive feature comparison table for:

**Your Product:** ${yourProduct}
**Competitor Products:** ${competitors || "2-3 competitor alternatives"}
**Comparison Categories:** ${comparisonCategories || "Features, Pricing, Support, Ease of Use"}
**Key Differentiators:** ${differentiators || "Your product's key strengths"}

Generate a complete comparison in this format:

### MARKDOWN TABLE
A full markdown comparison table with: Feature | Your Product | Competitor 1 | Competitor 2 | etc.
Use ✓, ✗, or partial indicators for feature availability
Include pricing comparison rows
Include star ratings for ease-of-use categories

### CATEGORY-BY-CATEGORY ANALYSIS
For each category, declare a "Winner" and explain why in 2 sentences

### PROS / CONS PER COMPETITOR
3 bullets per competitor, honest assessment

### MARKET POSITIONING SUMMARY
Where your product wins decisively, where it lags, and how to position it

Format everything in clean markdown.`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.6 });
    const result = completion.choices[0]?.message?.content || "Failed to generate comparison.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
