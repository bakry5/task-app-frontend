import { Formik, Form, Field, ErrorMessage } from 'formik';
import { taskSchema } from '../utils/validationSchemas';

const emptyValues = {
  title: '',
  description: '',
  status: 'To Do',
  priority: 'Medium',
  dueDate: '',
};

export default function TaskFormModal({ open, task, onClose, onSubmit }) {
  if (!open) return null;

  const initialValues = task
    ? {
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'To Do',
        priority: task.priority || 'Medium',
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
      }
    : emptyValues;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 py-6">
      <div className="max-h-full w-full max-w-lg overflow-y-auto rounded-lg bg-panel p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-ink">{task ? 'Edit task' : 'New task'}</h2>
          <button onClick={onClose} className="text-muted hover:text-ink">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={taskSchema}
          enableReinitialize
          onSubmit={async (values, { setSubmitting }) => {
            await onSubmit(values);
            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">Title</label>
                <Field
                  name="title"
                  className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                  placeholder="What needs doing?"
                />
                <ErrorMessage name="title" component="p" className="mt-1 text-xs text-high" />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">
                  Description
                </label>
                <Field
                  as="textarea"
                  name="description"
                  rows={3}
                  className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                  placeholder="Add more detail (optional)"
                />
                <ErrorMessage name="description" component="p" className="mt-1 text-xs text-high" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">Status</label>
                  <Field
                    as="select"
                    name="status"
                    className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                  >
                    <option>To Do</option>
                    <option>In Progress</option>
                    <option>Done</option>
                  </Field>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">
                    Priority
                  </label>
                  <Field
                    as="select"
                    name="priority"
                    className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </Field>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted">Due date</label>
                <Field
                  type="date"
                  name="dueDate"
                  className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none"
                />
                <ErrorMessage name="dueDate" component="p" className="mt-1 text-xs text-high" />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md px-4 py-2 text-sm font-medium text-muted hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
                >
                  {task ? 'Save changes' : 'Add task'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
