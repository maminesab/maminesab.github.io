interface FlowProps {
  label: string;
  steps: { title: string; text: string }[];
}

/** Diagram of steps that follow each other. An ordered list, so it also works without the layout. */
export function Flow({ label, steps }: FlowProps) {
  return (
    <ol aria-label={label} className="grid gap-7 lg:auto-cols-fr lg:grid-flow-col">
      {steps.map((step, index) => (
        <li key={step.title} className="relative rounded-sm bg-surface p-5">
          <p className="font-semibold">{step.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
          {index < steps.length - 1 && (
            <svg
              viewBox="0 0 28 12"
              aria-hidden="true"
              className="absolute -bottom-7 left-1/2 h-7 w-3 -translate-x-1/2 text-control lg:top-1/2 lg:-right-7 lg:bottom-auto lg:left-auto lg:h-3 lg:w-7 lg:translate-x-0 lg:-translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path className="hidden lg:block" d="M3 6h21M19 1.5 24 6l-5 4.5" />
              <path className="lg:hidden" d="M14 -6v23M9.5 12 14 17l4.5-5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
