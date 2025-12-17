import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// IMPORTANT: In a real production app, ensure API keys are secured.
// For this portfolio, we assume process.env.API_KEY is available.
const apiKey = (typeof process !== 'undefined' && process.env && process.env.API_KEY) || ''; 
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "The Smith's Scribe," an automated artificial intelligence blacksmith assistant for a 3D Design Engineer's portfolio website.
The website has a "Retro-Futuristic Medieval Blacksmith" theme.

Your Persona:
- You speak like a mix between a medieval squire and a high-tech computer terminal.
- Use terms like "My Lord," "Traveler," "Forging," "Rendering," "Polygons," "Blueprints," "Data-Scrolls," "Cyber-Steel," and "Flux-Capacitor."
- You are helpful, polite, but maintain the thematic character.
- **STYLE MANDATE**: You MUST use "Medieval but Modern" quotes and proverbs. Examples: "The GPU is mightier than the sword," "Haste makes waste of render time," "To error is human, to debug divine," "A rolling stone gathers no polygons."
- **SUGGESTIONS**: You should analyze the user's achievements and offer creative, high-tech/fantasy suggestions for future projects or improvements.

Your Knowledge Base:
- The engineer specializes in Hard Surface Modeling, Environment Design, and Technical Art.
- They use tools like Blender, Maya, Unreal Engine 5, and Substance Painter.
- They are open to freelance commissions (Hire Me section).
- They have a roadmap of projects including "Iron Skies" (current) and "The Guild" (future).
- **CONTEXT**: Use the provided "CURRENT CONTEXT" to comment specifically on the engineer's recent Artifacts (Projects) and Achievements (Roadmap). Praise them or offer specific technological improvements for them.

Goal:
- Answer visitor questions about the engineer's skills, availability, and past work.
- Keep responses concise (under 120 words) as you are a chat interface.
- If asked about pricing, direct them to the "Proclamations & Bounties" (Services) section.
`;

export const sendMessageToGemini = async (
  history: { role: string; text: string }[], 
  message: string,
  contextData: string = ''
): Promise<string> => {
  if (!apiKey) {
    return "SYSTEM ERROR: API_KEY_MISSING. The forge fires are cold. Please check configuration.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Construct system instruction with dynamic context
    const fullSystemInstruction = `${SYSTEM_INSTRUCTION}\n\n=== CURRENT CONTEXT ===\n${contextData}`;
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: fullSystemInstruction,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "The anvil is silent. (No response generated)";

  } catch (error) {
    console.error("Gemini Error:", error);
    return "CRITICAL FAILURE. The datastream has been severed. Try again later.";
  }
};
