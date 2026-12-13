import { AI_DESIGNER_LOCKED } from "lib/ai-designer";
import { geminiRoute } from "lib/gemini/route-handler";
import { generateImage } from "lib/gemini/server";

export const maxDuration = 60;

import { lockedRoute } from "../locked";

export const POST = AI_DESIGNER_LOCKED ? lockedRoute : geminiRoute(generateImage);
