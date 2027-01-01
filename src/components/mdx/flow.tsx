interface FlowProps {
  label: string;
  steps: { title: string; text: string }[];
}

/** Diagram of steps that follow each other. An ordered list, so it also works without the layout. */
export function Flow({ label, steps }: FlowProps) {
  return (
    <ol aria-label={label} className="my-8 grid gap-7 md:grid-flow-col md:auto-cols-fr">
      {steps.map((step, index) => (
        <li key={step.title} className="relative rounded-sm border border-line bg-surface p-4">
          <p className="font-semibold">{step.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
          {index < steps.length - 1 && (
            <svg
              viewBox="0 0 28 12"
              aria-hidden="true"
              className="absolute -bottom-7 left-1/2 h-7 w-3 -translate-x-1/2 text-control md:top-1/2 md:-right-7 md:bottom-auto md:left-auto md:h-3 md:w-7 md:translate-x-0 md:-translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path className="hidden md:block" d="M3 6h21M19 1.5 24 6l-5 4.5" />
              <path className="md:hidden" d="M14 -6v23M9.5 12 14 17l4.5-5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
