interface DefinitionGridProps {
  items: { title: string; text: string }[];
}

/** Short titles with an explanation, in two columns. */
export function DefinitionGrid({ items }: DefinitionGridProps) {
  return (
    <dl className="grid gap-x-8 gap-y-10 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title}>
          <dt className="text-xl font-semibold">{item.title}</dt>
          <dd className="mt-2 max-w-[32rem] leading-relaxed text-muted">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
