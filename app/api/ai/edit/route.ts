import { geminiRoute } from "lib/gemini/route-handler";
import { editImage } from "lib/gemini/server";

export const maxDuration = 60;

export const POST = geminiRoute(editImage);
