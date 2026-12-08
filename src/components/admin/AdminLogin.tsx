import { useEffect, useState, type FormEvent } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { fetchAdminAuthStatus, loginAdmin, setupAdminPassword } from '../../lib/api.ts';

interface AdminLoginProps {
  onAuthenticated: (token: string) => void;
}

export function AdminLogin({ onAuthenticated }: AdminLoginProps) {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAdminAuthStatus()
      .then((res) => setConfigured(res.configured))
      .catch(() => setConfigured(true));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!configured && password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const res = configured
        ? await loginAdmin(password)
        : await setupAdminPassword(password);
      onAuthenticated(res.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  if (configured === null) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white rounded-3xl border border-black/6 p-8 text-center text-sm text-[#64748B]">
        Checking admin session configuration...
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      <div className="bg-white rounded-3xl border border-black/6 p-7 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#F4F5F7] flex items-center justify-center text-[#EA580C]">
            {configured ? <Lock className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-[#141619]">
              {configured ? 'Admin Sign In' : 'Claim Admin Access'}
            </h1>
            <p className="text-xs text-[#64748B]">
              {configured
                ? 'Enter your Rawal Motor admin password.'
                : 'First-run setup: create an admin password (min. 8 characters).'}
            </p>
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input
            type="password"
            required
            minLength={configured ? 1 : 8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={configured ? 'Admin password' : 'Choose admin password (8+ chars)'}
            className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
          />

          {!configured && (
            <input
              type="password"
              required
              minLength={8}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm admin password"
              className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-xl bg-[#141619] hover:bg-[#272A30] disabled:opacity-60 text-white text-sm font-medium cursor-pointer"
          >
            {loading ? 'Verifying...' : configured ? 'Sign In' : 'Save & Open Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}
