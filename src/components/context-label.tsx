import type { Stage, Term } from "@/lib/content";

const CONTEXT_STYLE: Record<string, string> = {
  "daydream-client": "bg-grass text-white",
  agency: "bg-sky-pale text-ink",
  "in-house": "bg-ink text-page",
  family: "bg-surface text-ink border-ink",
};

/** Who the work was for. Every project shows exactly one; the words always show, never colour alone. */
export function ContextLabel({ context }: { context: Term | null }) {
  if (!context) return null;
  return <span className={`context-label ${CONTEXT_STYLE[context.slug] ?? "bg-lavender text-link-hover"}`}>{context.name}</span>;
}

const STAGE_LABEL: Record<Stage, string> = {
  exploring: "Exploring",
  in_development: "In development",
  available: "Available",
};

/** A Lab product’s stage, in the same shape. */
export function StageLabel({ stage }: { stage: Stage }) {
  return <span className="context-label bg-lavender text-link-hover">{STAGE_LABEL[stage]}</span>;
}
