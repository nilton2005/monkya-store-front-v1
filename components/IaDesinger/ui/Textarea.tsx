import React from "react";
import { cn } from "utils/cn";
export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-lg border border-monkya-cream/20 bg-monkya-canvas px-3 py-2 text-sm text-monkya-cream ring-offset-monkya-canvas placeholder:text-monkya-cream/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-monkya-yellow focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";
