interface Part {
  title: string;
  /** Technology behind it */
  with?: string;
  text: string;
}

interface Zone {
  title: string;
  text: string;
  parts: Part[];
}

interface ArchitectureProps {
  label: string;
  client: Part;
  /** Written beside the arrow from the client to the server */
  protocol: string;
  server: { title: string; text: string; entry: Part; services: Part[]; data: Zone };
  /** Outside systems that the services can use */
  external: Zone;
}

function Box({ part, dashed = false }: { part: Part; dashed?: boolean }) {
  return (
    <div className={`rounded-sm px-4 py-3.5 ${dashed ? "border border-dashed border-control" : "bg-surface"}`}>
      <p className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="font-semibold">{part.title}</span> {part.with && <span className="text-sm text-muted">{part.with}</span>}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted">{part.text}</p>
    </div>
  );
}

function ZoneTitle({ title, text }: { title: string; text: string }) {
  return (
    <p className="mb-3 text-sm leading-snug text-muted">
      <span className="font-semibold text-ink">{title}</span>
      <span className="block">{text}</span>
    </p>
  );
}

function Arrow({ row, text }: { row: string; text?: string }) {
  return (
    <div className={`relative col-start-1 flex h-9 items-center justify-center ${row}`}>
      <svg viewBox="0 0 12 36" aria-hidden="true" className="h-full w-3 text-control" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 3v29M1.5 27.5 6 32l4.5-4.5" />
      </svg>
      {text && <p className="absolute left-1/2 ml-4 text-sm text-muted">{text}</p>}
    </div>
  );
}

/** Parts of a system, what can be reached from outside, and what is private. Plain text in reading order without the layout. */
export function Architecture({ label, client, protocol, server, external }: ArchitectureProps) {
  return (
    <div role="group" aria-label={label} className="grid md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,13rem)]">
      <div className="col-start-1 row-start-1 mx-4 md:mx-5">
        <Box part={client} />
      </div>
      <Arrow row="row-start-2" text={protocol} />
      {/* The frame lies behind rows 3 to 7, so that the outside systems can line up with the services. */}
      <div aria-hidden="true" className="col-start-1 row-start-3 row-end-8 rounded-sm border border-control" />
      <div className="col-start-1 row-start-3 mx-4 pt-4 md:mx-5">
        <ZoneTitle title={server.title} text={server.text} />
        <Box part={server.entry} />
      </div>
      {/* Above the first service: only that one answers the web server. */}
      <Arrow row="row-start-4 sm:ml-2 sm:w-1/2" />
      <div className="col-start-1 row-start-5 mx-4 grid gap-3 sm:grid-cols-2 md:mx-5">
        {server.services.map((part) => (
          <Box key={part.title} part={part} />
        ))}
      </div>
      <Arrow row="row-start-6" />
      <div className="col-start-1 row-start-7 mx-4 mb-4 rounded-sm border border-line p-4 md:mx-5 md:mb-5">
        <ZoneTitle title={server.data.title} text={server.data.text} />
        <div className="grid gap-3 sm:grid-cols-2">
          {server.data.parts.map((part) => (
            <Box key={part.title} part={part} />
          ))}
        </div>
      </div>
      <svg
        viewBox="0 0 76 12"
        aria-hidden="true"
        className="col-start-2 row-start-5 -ml-5 h-3 w-[4.75rem] self-center text-control max-md:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 6h66" strokeDasharray="4 4" />
        <path d="M66 1.5 70.5 6 66 10.5" />
      </svg>
      <div className="row-start-8 mx-4 mt-8 md:mx-0 md:col-start-3 md:row-start-3 md:row-end-8 md:mt-0 md:self-center">
        <ZoneTitle title={external.title} text={external.text} />
        <div className="grid gap-3">
          {external.parts.map((part) => (
            <Box key={part.title} part={part} dashed />
          ))}
        </div>
      </div>
    </div>
  );
}
