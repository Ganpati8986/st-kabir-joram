import { Reveal } from "./fx";

export default function CalendarTable({ columns, rows }: { columns: { key: string; label: string }[]; rows: Record<string, string>[] }) {
  return (
    <Reveal>
      <div className="overflow-x-auto rounded-lg shadow-lg" data-lenis-prevent-wheel>
        <table className="w-full min-w-[560px] border-collapse bg-white text-left">
          <thead className="bg-brand-deep text-white">
            <tr>{columns.map((c) => <th key={c.key} scope="col" className="px-6 py-4 text-sm font-extrabold">{c.label}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-ink/10 transition-colors odd:bg-paper hover:bg-accent/20">
                {columns.map((c, j) => (
                  j === 0
                    ? <th key={c.key} scope="row" className="px-6 py-4 font-display text-lg font-bold">{r[c.key]}</th>
                    : <td key={c.key} className="px-6 py-4 text-ink/80">{r[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
