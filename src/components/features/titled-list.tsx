interface TitledListProps {
  items: { title: string; text: string }[];
  /** Three short items side by side, or two columns of longer ones. */
  columns?: 2 | 3;
}

/** Short statements, each with a title. */
export function TitledList({ items, columns = 2 }: TitledListProps) {
  return (
    <dl className={`grid gap-x-12 gap-y-8 ${columns === 3 ? "md:grid-cols-3 md:gap-x-8" : "md:grid-cols-2"}`}>
      {items.map((item) => (
        <div key={item.title}>
          <dt className="font-semibold">{item.title}</dt>
          <dd className="mt-2 max-w-[38rem] leading-relaxed text-muted">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
