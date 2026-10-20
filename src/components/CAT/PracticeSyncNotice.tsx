import { useAuth } from '../../contexts/AuthContext';
interface Props { loading: boolean; error: string | null; onRetry: () => void }
export default function PracticeSyncNotice({ loading, error, onRetry }: Props) {
  const { user } = useAuth();
  if (!loading && !error && user) return null;
  return <div role={error ? 'alert' : 'status'} className="mx-4 my-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
    {loading ? 'Loading practice progress…' : error || 'Guest progress is saved on this browser only. Sign in before practising to sync across devices.'}
    {!loading && error && <button type="button" onClick={onRetry} className="ml-3 min-h-11 underline font-semibold">Retry loading</button>}
  </div>;
}
