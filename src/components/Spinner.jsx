export default function Spinner({ label }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink/15 border-t-primary" />
      {label && <p className="text-sm text-muted">{label}</p>}
    </div>
  );
}
