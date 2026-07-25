export default function EmptyState({ title, description }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-ink/15 bg-panel/60 px-6 py-16 text-center">
      <span className="font-display text-4xl text-ink/20">§</span>
      <h3 className="mt-3 font-display text-lg text-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
    </div>
  );
}
