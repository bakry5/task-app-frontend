import { formatDate, getSerial, isOverdue } from '../utils/format';

const statusStyles = {
  'To Do': 'border-todo',
  'In Progress': 'border-progress',
  Done: 'border-done',
};

const statusTextStyles = {
  'To Do': 'bg-todo/10 text-todo',
  'In Progress': 'bg-progress/10 text-progress',
  Done: 'bg-done/10 text-done',
};

const priorityStyles = {
  Low: 'border-low text-low',
  Medium: 'border-medium text-medium',
  High: 'border-high text-high',
};

export default function TaskCard({ task, onEdit, onDelete }) {
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div
      className={`relative rounded-lg border-l-4 bg-panel p-4 shadow-sm transition hover:shadow-md ${statusStyles[task.status]}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-xs text-muted">{getSerial(task._id)}</span>
        <span
          className={`rotate-2 rounded-full border-2 border-dashed px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">{task.title}</h3>
      {task.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{task.description}</p>}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusTextStyles[task.status]}`}>
          {task.status}
        </span>
        <span className={`font-mono text-xs ${overdue ? 'font-semibold text-high' : 'text-muted'}`}>
          {overdue ? 'Overdue · ' : ''}
          {formatDate(task.dueDate)}
        </span>
      </div>

      <div className="mt-4 flex justify-end gap-3 border-t border-ink/5 pt-3">
        <button onClick={() => onEdit(task)} className="text-xs font-medium text-primary hover:underline">
          Edit
        </button>
        <button onClick={() => onDelete(task)} className="text-xs font-medium text-high hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
