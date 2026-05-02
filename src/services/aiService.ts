import { GoogleGenAI } from "@google/genai";

// Use the correct pattern from the gemini-api skill
const API_KEY = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

export interface WebsiteConfig {
  name: string;
  industry: string;
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    imageType: string;
  };
  sections: {
    type: "features" | "services" | "pricing" | "faq" | "contact" | "grid" | "media";
    title: string;
    items: any[];
  }[];
  style: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    backgroundStyle: string; // "minimal", "glass", "atmospheric", "bold"
  };
}

export async function generateWebsiteVariations(prompt: string): Promise<WebsiteConfig[]> {
  // Use a modern thinking-capable model from the allowed list
  // gemini-3-flash-preview is fast and robust for JSON
  const modelName = "gemini-3-flash-preview"; 

  const systemPrompt = `You are a world-class AI web designer at an elite creative agency. 
  Your goal is to generate 3 distinct, premium website variations based on the user's business idea.
  
  Variation 1: LUXURY / PREMIUM - High-end, cinematic, elegant, darker, bold typography.
  Variation 2: CLEAN / MINIMAL - Crisp, modern, light-focused, clear whitespace, fast-conversion.
  Variation 3: BOLD / EXPERIMENTAL - Strong colors, dynamic grids, high-personality, unique layout.

  Return a JSON array of 3 objects following this schema. 
  Use REAL, conversion-optimized copy (headlines, etc).
  Industry must be detected accurately.
  
  JSON Schema:
  {
    "name": "string",
    "industry": "string (one of: beauty, fitness, restaurant, realestate, music, tech, startup, consulting, automotive)",
    "hero": { "title": "string", "subtitle": "string", "cta": "string", "imageType": "string" },
    "sections": [{ "type": "string", "title": "string", "items": ["string or object"] }],
    "style": { "primaryColor": "hex", "secondaryColor": "hex", "fontFamily": "font-sans | font-mono", "backgroundStyle": "string" }
  }`;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `${systemPrompt}\n\nUser Idea: ${prompt}`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "[]";
    const data = JSON.parse(text);
    return Array.isArray(data) ? data : [data];
  } catch (error) {
    console.error("AI Generation failed:", error);
    return [
      {
        name: "Eco-Tech Solutions",
        industry: "tech",
        hero: {
          title: "Intelligent Systems for a Greener Planet",
          subtitle: "Deploy AI-driven environmental monitoring in minutes.",
          cta: "Start Your Pilot",
          imageType: "tech"
        },
        sections: [
          { type: "features", title: "Key Capabilities", items: ["Real-time Analysis", "Cloud Integration", "Carbon Tracking"] }
        ],
        style: { primaryColor: "#10b981", secondaryColor: "#065f46", fontFamily: "font-sans", backgroundStyle: "minimal" }
      }
    ];
  }
}
