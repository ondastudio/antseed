import { cn } from "../../lib/cn";

/**
 * ModelMarquee — an infinite horizontal scroll of model names, set in
 * Inter Tight (the "Claude · GPT · Gemini · …" strip in the hero).
 * Pure CSS animation (see `--animate-marquee` in global.css); the list is
 * duplicated so the loop is seamless. Edges fade out via a mask gradient.
 */
export interface ModelMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  models?: string[];
}

const DEFAULT_MODELS = ["Claude", "GPT", "Gemini", "DeepSeek", "Llama", "Qwen", "Mistral", "Kimi", "GLM"];

export function ModelMarquee({ models = DEFAULT_MODELS, className, ...props }: ModelMarqueeProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
      {...props}
    >
      <div className="flex w-max animate-marquee gap-14">
        {[...models, ...models].map((model, i) => (
          <span
            key={i}
            aria-hidden={i >= models.length}
            className="font-marquee text-[30px] font-semibold tracking-[-0.9px] whitespace-nowrap"
          >
            {model}
          </span>
        ))}
      </div>
    </div>
  );
}
