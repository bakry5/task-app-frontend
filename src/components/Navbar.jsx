import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { logout } from '../api/auth';

export default function Navbar() {
  const { user, clearUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {}
    clearUser();
    toast.success('Signed out');
    navigate('/login');
  };

  return (
    <header className="border-b border-ink/10 bg-panel">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold text-ink">bakry</span>
          <span className="hidden font-mono text-xs uppercase tracking-widest text-muted sm:inline">
            task register
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-muted sm:inline">{user?.name}</span>
          <button
            onClick={handleLogout}
            className="rounded-md border border-ink/15 px-3 py-1.5 text-sm font-medium text-ink transition hover:border-primary hover:text-primary"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
