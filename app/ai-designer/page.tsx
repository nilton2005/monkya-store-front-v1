import { LockedDesigner } from "components/ai-design/locked-designer";
import { AI_DESIGNER_LOCKED } from "lib/ai-designer";
import AIDesignerClient from "./designer-client";

export default function AIDesignerPage() {
  if (AI_DESIGNER_LOCKED) return <LockedDesigner />;
  return <AIDesignerClient />;
}
