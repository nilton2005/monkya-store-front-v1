import { geminiRoute } from "lib/gemini/route-handler";
import { generateImage } from "lib/gemini/server";

export const maxDuration = 60;

export const POST = geminiRoute(generateImage);
