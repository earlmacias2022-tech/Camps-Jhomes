import { useCallback, useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons';
import { getAdminDayTours, updateDayTour } from '../services/dayTours';

function DayTourDialog({ option, onClose, onSave }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(() => ({
    name: option.name,
    description: option.description,
    duration: option.duration ?? '',
    price: String(option.price ?? ''),
    note: option.note ?? '',
  }));
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    try {
      await onSave(option.id, {
        ...form,
        price: Number(form.price),
      });
    } catch {
      // The manager shows the error in a toast and leaves the dialog open.
    } finally {
      setIsSaving(false);
    }
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  return (
    <dialog
      ref={dialogRef}
      className="admin-action-dialog"
      aria-labelledby="day-tour-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
    >
      <div className="admin-action-dialog-head">
        <h2 id="day-tour-dialog-title">Edit day-tour option</h2>
        <button type="button" className="admin-modal-close" onClick={onClose} aria-label="Close dialog">
          <CloseIcon size={18} />
        </button>
      </div>
      <form className="admin-accommodation-form" onSubmit={handleSubmit}>
        <div className="admin-accommodation-form-grid">
          <label>
            Option name
            <input name="name" value={form.name} onChange={updateField} maxLength={100} required autoFocus />
          </label>
          <label>
            Price (₱)
            <input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateField} required />
          </label>
          <label className="admin-accommodation-description">
            Description
            <textarea name="description" value={form.description} onChange={updateField} maxLength={2000} rows={3} required />
          </label>
          <label>
            Duration
            <input name="duration" value={form.duration} onChange={updateField} maxLength={100} required placeholder="For example, 30 minutes" />
          </label>
          <label>
            Additional note <span className="admin-field-optional">Optional</span>
            <input name="note" value={form.note} onChange={updateField} maxLength={500} />
          </label>
        </div>
        <div className="admin-accommodation-form-actions">
          <button type="button" className="admin-btn admin-btn-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="admin-btn admin-btn-primary" disabled={isSaving}>
            {isSaving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>
    </dialog>
  );
}

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(onDismiss, 4500);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;
  return (
    <div className={`admin-toast is-${toast.kind}`} role={toast.kind === 'error' ? 'alert' : 'status'}>
      <span>{toast.message}</span>
      <button type="button" onClick={onDismiss} aria-label="Dismiss notification"><CloseIcon size={16} /></button>
    </div>
  );
}

function formatPeso(amount) {
  return `₱${Number(amount).toLocaleString('en-PH', { maximumFractionDigits: 2 })}`;
}

function AdminDayTourManager({ options, onOptionsChange }) {
  const [isLoading, setIsLoading] = useState(true);
  const [modalOption, setModalOption] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, kind = 'success') => setToast({ id: Date.now(), message, kind }), []);

  const loadOptions = useCallback(async () => {
    setIsLoading(true);
    try {
      onOptionsChange(await getAdminDayTours());
    } catch (error) {
      notify(error.message || 'Unable to load day-tour options.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [notify, onOptionsChange]);

  useEffect(() => {
    let isMounted = true;
    getAdminDayTours()
      .then((loadedOptions) => { if (isMounted) onOptionsChange(loadedOptions); })
      .catch((error) => { if (isMounted) notify(error.message || 'Unable to load day-tour options.', 'error'); })
      .finally(() => { if (isMounted) setIsLoading(false); });
    return () => { isMounted = false; };
  }, [notify, onOptionsChange]);

  async function saveOption(slug, values) {
    try {
      await updateDayTour(slug, values);
      await loadOptions();
      setModalOption(null);
      notify('Day-tour option updated.');
    } catch (error) {
      notify(error.message || 'Unable to save day-tour option.', 'error');
      throw error;
    }
  }

  return (
    <div className="admin-stack">
      <section className="admin-panel">
        <div className="admin-panel-header admin-accommodation-heading">
          <div>
            <h2>Day-tour options</h2>
            <p>Manage the two published visit options. Options cannot be added or deleted.</p>
          </div>
        </div>
        {isLoading ? (
          <div className="admin-table-skeleton" aria-label="Loading day-tour options">
            {[0, 1].map((row) => <div key={row} className="admin-table-skeleton-row" />)}
          </div>
        ) : options.length === 0 ? (
          <div className="admin-empty-state"><p>Day-tour options are temporarily unavailable.</p></div>
        ) : (
          <div className="admin-daytour-grid">
            {options.map((option) => (
              <article key={option.id} className="admin-panel admin-daytour-card">
                <div className="admin-daytour-head">
                  <span className="admin-tag is-ochre">{option.duration}</span>
                  <p className="admin-daytour-price tabular-nums">{formatPeso(option.price)}</p>
                </div>
                <h3 className="admin-daytour-title">{option.name}</h3>
                <p className="admin-daytour-desc">{option.description}</p>
                {option.note && <p className="admin-daytour-note">{option.note}</p>}
                <button type="button" className="admin-btn admin-btn-secondary admin-btn-sm" onClick={() => setModalOption(option)}>
                  Edit option
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
      {modalOption && (
        <DayTourDialog option={modalOption} onClose={() => setModalOption(null)} onSave={saveOption} />
      )}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default AdminDayTourManager;
