"use client";

/** A labeled range input with its current value shown on the right. */
export function Slider({
  label,
  display,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between items-baseline mb-1">
        <span className="font-mono text-[11px] tracking-widest uppercase text-text-tertiary">{label}</span>
        <span className="font-mono text-sm text-text-primary">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-solution-accent"
      />
    </label>
  );
}

/** One computed figure with a caption. `bad` marks a value that fails a limit. */
export function Stat({ label, value, note, bad = false }: { label: string; value: string; note?: string; bad?: boolean }) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 ${
        bad ? "border-problem-accent/40 bg-problem-bg" : "border-border bg-surface"
      }`}
    >
      <p className="font-mono text-[11px] tracking-widest uppercase text-text-tertiary mb-1">{label}</p>
      <p className={`font-mono text-lg font-semibold ${bad ? "text-problem-accent-strong" : "text-text-primary"}`}>
        {value}
      </p>
      {note && <p className="text-sm text-text-secondary mt-1 leading-relaxed">{note}</p>}
    </div>
  );
}

export function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3">{title}</h2>
      <p className="text-base text-text-secondary font-light max-w-xl mx-auto leading-relaxed">{subtitle}</p>
    </div>
  );
}
