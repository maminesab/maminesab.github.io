export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-50 -translate-y-20 rounded-sm bg-ink px-4 py-3 font-medium text-canvas focus:translate-y-0"
    >
      {label}
    </a>
  );
}
