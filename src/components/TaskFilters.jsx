const statuses = ['To Do', 'In Progress', 'Done'];
const priorities = ['Low', 'Medium', 'High'];

export default function TaskFilters({ filters, onChange, onReset }) {
  const isActive = filters.status || filters.priority || filters.keyword;

  return (
    <div className="space-y-4 rounded-lg border border-ink/10 bg-panel p-4">
      <div className="flex items-center gap-3">
        <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          value={filters.keyword}
          onChange={(e) => onChange({ ...filters, keyword: e.target.value })}
          placeholder="Search by title"
          className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="mr-1 self-center font-mono text-xs uppercase tracking-widest text-muted">status</span>
        <button
          onClick={() => onChange({ ...filters, status: '' })}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
            !filters.status ? 'border-primary bg-primary text-white' : 'border-ink/15 text-muted hover:border-ink/30'
          }`}
        >
          All
        </button>
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => onChange({ ...filters, status })}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              filters.status === status
                ? 'border-primary bg-primary text-white'
                : 'border-ink/15 text-muted hover:border-ink/30'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="mr-1 self-center font-mono text-xs uppercase tracking-widest text-muted">priority</span>
        <button
          onClick={() => onChange({ ...filters, priority: '' })}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
            !filters.priority ? 'border-primary bg-primary text-white' : 'border-ink/15 text-muted hover:border-ink/30'
          }`}
        >
          All
        </button>
        {priorities.map((priority) => (
          <button
            key={priority}
            onClick={() => onChange({ ...filters, priority })}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              filters.priority === priority
                ? 'border-primary bg-primary text-white'
                : 'border-ink/15 text-muted hover:border-ink/30'
            }`}
          >
            {priority}
          </button>
        ))}
      </div>

      {isActive && (
        <button onClick={onReset} className="text-xs font-medium text-primary hover:underline">
          Clear filters
        </button>
      )}
    </div>
  );
}
