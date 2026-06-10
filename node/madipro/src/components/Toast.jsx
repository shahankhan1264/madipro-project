import { useToastStore } from '../store/toastStore';
import './Toast.css';

export default function Toast() {
  const { toasts, remove } = useToastStore();
  if (!toasts.length) return null;

  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`} role="alert">
          <span className="toast-icon">
            {t.type === 'success' ? '\u2713' : t.type === 'error' ? '\u2715' : '\u2139'}
          </span>
          <span className="toast-msg">{t.message}</span>
          <button className="toast-close" onClick={() => remove(t.id)} aria-label="Dismiss">{'\u00d7'}</button>
        </div>
      ))}
    </div>
  );
}
