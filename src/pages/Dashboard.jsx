import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TaskFilters from '../components/TaskFilters';
import TaskCard from '../components/TaskCard';
import TaskFormModal from '../components/TaskFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import Spinner from '../components/Spinner';
import { getTasks, createTask, updateTask, deleteTask } from '../api/tasks';
import { useAuth } from '../context/AuthContext';

const emptyFilters = { keyword: '', status: '', priority: '' };

export default function Dashboard() {
  const { clearUser } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [filters, setFilters] = useState(emptyFilters);
  const [modal, setModal] = useState({ open: false, task: null });
  const [confirm, setConfirm] = useState({ open: false, task: null });

  const fetchTasks = useCallback(
    async (activeFilters) => {
      setLoading(true);
      setLoadError(false);
      try {
        const params = {};
        if (activeFilters.keyword) params.keyword = activeFilters.keyword;
        if (activeFilters.status) params.status = activeFilters.status;
        if (activeFilters.priority) params.priority = activeFilters.priority;

        const res = await getTasks(params);
        setTasks(res.data.data);
      } catch (err) {
        if (err.response?.status === 401) {
          clearUser();
          navigate('/login');
          return;
        }
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    },
    [clearUser, navigate]
  );

  useEffect(() => {
    const timeout = setTimeout(() => fetchTasks(filters), 350);
    return () => clearTimeout(timeout);
  }, [filters, fetchTasks]);

  const handleCreate = async (values) => {
    try {
      await createTask(values);
      toast.success('Task added');
      setModal({ open: false, task: null });
      fetchTasks(filters);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create task');
    }
  };

  const handleUpdate = async (values) => {
    try {
      await updateTask(modal.task._id, values);
      toast.success('Task updated');
      setModal({ open: false, task: null });
      fetchTasks(filters);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update task');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(confirm.task._id);
      toast.success('Task deleted');
      setConfirm({ open: false, task: null });
      fetchTasks(filters);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete task');
    }
  };

  const hasFilters = filters.keyword || filters.status || filters.priority;

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">Your tasks</h1>
            <p className="text-sm text-muted">
              {tasks.length} entr{tasks.length === 1 ? 'y' : 'ies'} on record
            </p>
          </div>
          <button
            onClick={() => setModal({ open: true, task: null })}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-dark"
          >
            + New task
          </button>
        </div>

        <div className="mt-6">
          <TaskFilters filters={filters} onChange={setFilters} onReset={() => setFilters(emptyFilters)} />
        </div>

        <div className="mt-6">
          {loading ? (
            <Spinner label="Loading tasks…" />
          ) : loadError ? (
            <EmptyState
              title="Couldn't load your tasks"
              description="Something went wrong on our end. Please try again."
            />
          ) : tasks.length === 0 ? (
            <EmptyState
              title={hasFilters ? 'No matching tasks' : 'No entries yet'}
              description={
                hasFilters
                  ? 'Try a different search term or clear your filters.'
                  : 'Add your first task to get started.'
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={(t) => setModal({ open: true, task: t })}
                  onDelete={(t) => setConfirm({ open: true, task: t })}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <TaskFormModal
        open={modal.open}
        task={modal.task}
        onClose={() => setModal({ open: false, task: null })}
        onSubmit={modal.task ? handleUpdate : handleCreate}
      />

      <ConfirmDialog
        open={confirm.open}
        title="Delete this task?"
        message={confirm.task ? `"${confirm.task.title}" will be removed for good.` : ''}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirm({ open: false, task: null })}
      />
    </div>
  );
}
