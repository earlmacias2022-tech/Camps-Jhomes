import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CloseIcon, SearchIcon } from './Icons';
import { accommodationCategories } from '../data/accommodationCategories';
import { getAccommodationImage as getLegacyAccommodationImage } from '../data/accommodationImages';
import {
  accommodationImageUrl,
  createAccommodation,
  getAdminAccommodations,
  permanentlyDeleteAccommodation,
  setAccommodationActive,
  permanentlyDeleteAccommodationImage,
  updateAccommodation,
  uploadAccommodationImage,
} from '../services/accommodations';

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const EMPTY_FORM = {
  name: '',
  description: '',
  category: accommodationCategories[0].id,
  price: '',
  pricingBasis: '',
  minGuests: '',
  maxGuests: '',
  extraGuestPrice: '',
  removeLegacyImage: false,
};

function formatPrice(amount) {
  return `₱${Number(amount).toLocaleString('en-PH', { maximumFractionDigits: 2 })}`;
}

function getCapacityLabel(item) {
  if (item.minGuests == null || item.maxGuests == null) return 'Not specified';
  return item.minGuests === item.maxGuests
    ? `${item.minGuests} guests`
    : `${item.minGuests}–${item.maxGuests} guests`;
}

function getAccommodationPhotos(item) {
  const uploadedPhotos = (item.images ?? []).map((photo) => ({
    id: photo.id,
    src: accommodationImageUrl(item.id, item.updatedAt, photo.id),
  }));
  if (uploadedPhotos.length) return uploadedPhotos;
  const legacyPhoto = getLegacyAccommodationImage(item.imageKey);
  return legacyPhoto ? [{ id: null, src: legacyPhoto }] : [];
}

function getImageUrl(item) {
  return getAccommodationPhotos(item)[0]?.src;
}

function AccommodationDialog({ title, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="admin-action-dialog"
      aria-labelledby="accommodation-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="admin-action-dialog-head">
        <h2 id="accommodation-dialog-title">{title}</h2>
        <button type="button" className="admin-modal-close" onClick={onClose} aria-label="Close dialog">
          <CloseIcon size={18} />
        </button>
      </div>
      {children}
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
      <button type="button" onClick={onDismiss} aria-label="Dismiss notification">
        <CloseIcon size={16} />
      </button>
    </div>
  );
}

function AdminAccommodationManager({ onItemsChange }) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [pendingImages, setPendingImages] = useState([]);
  const [removeImageIds, setRemoveImageIds] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const notify = useCallback((message, kind = 'success') => {
    setToast({ id: Date.now(), message, kind });
  }, []);

  const acceptItems = useCallback((loadedItems) => {
    setItems(loadedItems);
    onItemsChange(loadedItems
      .filter((item) => item.active)
      .map((item) => {
        const category = accommodationCategories.find((entry) => entry.id === item.category);
        const capacity = item.minGuests == null || item.maxGuests == null
          ? ''
          : item.minGuests === item.maxGuests
            ? `${item.minGuests} guests`
            : `${item.minGuests}–${item.maxGuests} guests`;
        return {
          ...item,
          groupId: item.category,
          groupTitle: category?.title || 'Accommodation',
          image: getImageUrl(item),
          images: getAccommodationPhotos(item),
          priceUnit: item.pricingBasis,
          capacity,
          extraCharge: item.extraGuestPrice == null
            ? ''
            : `+ ${formatPrice(item.extraGuestPrice)} per additional guest`,
        };
      }));
  }, [onItemsChange]);

  const loadItems = useCallback(async () => {
    setIsLoading(true);
    try {
      acceptItems(await getAdminAccommodations());
    } catch (error) {
      notify(error.message || 'Unable to load accommodations.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [acceptItems, notify]);

  useEffect(() => {
    let isMounted = true;
    getAdminAccommodations()
      .then((loadedItems) => {
        if (isMounted) acceptItems(loadedItems);
      })
      .catch((error) => {
        if (isMounted) notify(error.message || 'Unable to load accommodations.', 'error');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [acceptItems, notify]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      return !query || [item.name, item.description, item.pricingBasis]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [categoryFilter, items, searchQuery]);

  function openCreateDialog() {
    discardPendingImages();
    setRemoveImageIds([]);
    setForm(EMPTY_FORM);
    setModal({ type: 'form', item: null });
  }

  function openEditDialog(item) {
    discardPendingImages();
    setRemoveImageIds([]);
    setForm({
      name: item.name,
      description: item.description,
      category: item.category || accommodationCategories[0].id,
      price: String(item.price ?? ''),
      pricingBasis: item.pricingBasis || '',
      minGuests: item.minGuests == null ? '' : String(item.minGuests),
      maxGuests: item.maxGuests == null ? '' : String(item.maxGuests),
      extraGuestPrice: item.extraGuestPrice == null ? '' : String(item.extraGuestPrice),
      removeLegacyImage: false,
    });
    setModal({ type: 'form', item });
  }

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handleImageSelection(event) {
    const input = event.currentTarget;
    const files = [...(input.files ?? [])];
    input.value = '';
    if (!files.length) return;
    const accepted = [];
    let rejected = 0;
    for (const file of files) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type) || file.size > MAX_IMAGE_SIZE_BYTES) {
        rejected += 1;
        continue;
      }
      accepted.push({
        key: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }
    if (accepted.length) setPendingImages((previous) => [...previous, ...accepted]);
    if (rejected) {
      notify(`${rejected} photo${rejected === 1 ? '' : 's'} skipped. Use JPEG, PNG, or WebP files no larger than 10 MB each.`, 'error');
    }
  }

  function discardPendingImages() {
    pendingImages.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
    setPendingImages([]);
  }

  function removePendingImage(key) {
    const photo = pendingImages.find((item) => item.key === key);
    if (photo) URL.revokeObjectURL(photo.previewUrl);
    setPendingImages((previous) => previous.filter((item) => item.key !== key));
  }

  function toggleSavedImageRemoval(photo) {
    if (!photo.id) {
      setForm((previous) => ({ ...previous, removeLegacyImage: !previous.removeLegacyImage }));
      return;
    }
    setRemoveImageIds((previous) => previous.includes(photo.id)
      ? previous.filter((id) => id !== photo.id)
      : [...previous, photo.id]);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    const payload = {
      name: form.name,
      description: form.description,
      category: form.category,
      price: form.price === '' ? null : Number(form.price),
      pricingBasis: form.pricingBasis,
      minGuests: form.minGuests === '' ? null : Number(form.minGuests),
      maxGuests: form.maxGuests === '' ? null : Number(form.maxGuests),
      extraGuestPrice: form.extraGuestPrice === '' ? null : Number(form.extraGuestPrice),
      removeLegacyImage: form.removeLegacyImage,
    };

    try {
      const saved = modal.item
        ? await updateAccommodation(modal.item.id, payload)
        : await createAccommodation(payload);
      let failedPhotoChanges = 0;
      for (const photo of pendingImages) {
        try {
          await uploadAccommodationImage(saved.id, photo.file);
        } catch {
          failedPhotoChanges += 1;
        }
      }
      for (const imageId of removeImageIds) {
        try {
          await permanentlyDeleteAccommodationImage(saved.id, imageId);
        } catch {
          failedPhotoChanges += 1;
        }
      }

      const action = modal.item ? 'Accommodation updated.' : 'Accommodation added.';
      setModal(null);
      discardPendingImages();
      setRemoveImageIds([]);
      notify(failedPhotoChanges
        ? `${action} ${failedPhotoChanges} photo change${failedPhotoChanges === 1 ? '' : 's'} could not be completed.`
        : action, failedPhotoChanges ? 'error' : 'success');
      await loadItems();
    } catch (error) {
      notify(error.message || 'Unable to save accommodation.', 'error');
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmStatusChange() {
    const { item, active } = modal;
    setBusyId(item.id);
    try {
      await setAccommodationActive(item.id, active);
      setModal(null);
      notify(active ? 'Accommodation is active on the public site.' : 'Accommodation hidden from the public site.');
      await loadItems();
    } catch (error) {
      notify(error.message || 'Unable to update accommodation status.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    const { item } = modal;
    setBusyId(item.id);
    try {
      await permanentlyDeleteAccommodation(item.id);
      setModal(null);
      notify('Accommodation permanently deleted.');
      await loadItems();
    } catch (error) {
      notify(error.message || 'Unable to delete accommodation.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  const currentPhotos = modal?.type === 'form' && modal.item
    ? getAccommodationPhotos(modal.item)
    : [];
  const visibleCurrentPhotos = currentPhotos;

  function closeDialog() {
    discardPendingImages();
    setRemoveImageIds([]);
    setForm(EMPTY_FORM);
    setModal(null);
  }

  return (
    <div className="admin-stack">
      <section className="admin-panel">
        <div className="admin-panel-header admin-accommodation-heading">
          <div>
            <h2>Accommodation catalog</h2>
            <p>Changes to active items appear on the public website.</p>
          </div>
          <button type="button" className="admin-btn admin-btn-primary" onClick={openCreateDialog}>
            Add accommodation
          </button>
        </div>

        <div className="admin-toolbar">
          <div className="admin-filter-group" role="group" aria-label="Filter accommodations by category">
            <button type="button" className={`admin-filter-btn ${categoryFilter === 'all' ? 'is-active' : ''}`} onClick={() => setCategoryFilter('all')}>
              All ({items.length})
            </button>
            {accommodationCategories.map((category) => (
              <button key={category.id} type="button" className={`admin-filter-btn ${categoryFilter === category.id ? 'is-active' : ''}`} onClick={() => setCategoryFilter(category.id)}>
                {category.title} ({items.filter((item) => item.category === category.id).length})
              </button>
            ))}
          </div>
          <div className="admin-search-box">
            <SearchIcon size={15} className="admin-search-icon" />
            <label className="sr-only" htmlFor="admin-accommodation-search">Search accommodations</label>
            <input id="admin-accommodation-search" type="search" placeholder="Search accommodations…" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
          </div>
        </div>

        {isLoading ? (
          <div className="admin-table-skeleton" aria-label="Loading accommodations">
            {[0, 1, 2].map((row) => <div key={row} className="admin-table-skeleton-row" />)}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="admin-empty-state">
            <p>{items.length ? 'No accommodations match this filter.' : 'No accommodations yet. Add the first one to start the catalog.'}</p>
            {items.length > 0 && (
              <button type="button" className="admin-btn admin-btn-secondary admin-btn-sm" onClick={() => { setCategoryFilter('all'); setSearchQuery(''); }}>
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Stay</th><th>Category</th><th>Rate</th><th>Capacity &amp; Extras</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => {
                  const category = accommodationCategories.find((entry) => entry.id === item.category);
                  const image = getImageUrl(item);
                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="admin-stay-cell">
                          {image && <img src={image} alt="" className="admin-stay-thumb" />}
                          <div><strong className="admin-cell-strong">{item.name}</strong><p className="admin-stay-desc">{item.description}</p></div>
                        </div>
                      </td>
                      <td><span className="admin-tag">{category?.title || 'Choose category'}</span></td>
                      <td className="tabular-nums admin-cell-rate">{formatPrice(item.price)} <span className="admin-cell-unit">{item.pricingBasis}</span></td>
                      <td><div className="admin-chips"><span className="admin-chip">{getCapacityLabel(item)}</span>{item.extraGuestPrice != null && <span className="admin-chip is-highlight">+ {formatPrice(item.extraGuestPrice)} per extra guest</span>}</div></td>
                      <td><span className={`admin-badge ${item.active ? 'is-success' : 'is-neutral'}`}>{item.active ? 'Active' : 'Inactive'}</span></td>
                      <td>
                        <div className="admin-accommodation-actions">
                          <button type="button" className="admin-btn admin-btn-secondary admin-btn-sm" onClick={() => openEditDialog(item)}>Edit</button>
                          <button type="button" className="admin-btn admin-btn-secondary admin-btn-sm" disabled={busyId === item.id} onClick={() => setModal({ type: 'status', item, active: !item.active })}>{item.active ? 'Hide' : 'Activate'}</button>
                          <button type="button" className="admin-btn admin-btn-danger admin-btn-sm" disabled={busyId === item.id} onClick={() => setModal({ type: 'delete', item })}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </section>

      {modal?.type === 'form' && (
        <AccommodationDialog title={modal.item ? 'Edit accommodation' : 'Add accommodation'} onClose={closeDialog}>
          <form className="admin-accommodation-form" onSubmit={handleSubmit}>
            <div className="admin-accommodation-form-grid">
              <label>
                Accommodation name
                <input name="name" value={form.name} onChange={updateForm} maxLength={100} required autoFocus />
              </label>
              <label>
                Category
                <select name="category" value={form.category} onChange={updateForm} required>
                  {accommodationCategories.map((category) => <option key={category.id} value={category.id}>{category.title}</option>)}
                </select>
              </label>
              <label className="admin-accommodation-description">
                Description
                <textarea name="description" value={form.description} onChange={updateForm} maxLength={2000} rows={3} required />
              </label>
              <label>
                Price (₱)
                <input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateForm} required />
              </label>
              <label>
                Pricing basis
                <input name="pricingBasis" value={form.pricingBasis} onChange={updateForm} maxLength={50} placeholder="For example, base rate or per night" required />
              </label>
              <label>
                Minimum guests <span className="admin-field-optional">Optional</span>
                <input name="minGuests" type="number" min="1" step="1" value={form.minGuests} onChange={updateForm} />
              </label>
              <label>
                Maximum guests <span className="admin-field-optional">Optional</span>
                <input name="maxGuests" type="number" min="1" step="1" value={form.maxGuests} onChange={updateForm} />
              </label>
              <label>
                Extra guest price (₱) <span className="admin-field-optional">Optional</span>
                <input name="extraGuestPrice" type="number" min="0" step="0.01" value={form.extraGuestPrice} onChange={updateForm} />
              </label>
              <label className="admin-upload-control">
                Photos <span className="admin-field-optional">Optional · JPEG, PNG, or WebP · up to 10 MB each</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageSelection} multiple />
              </label>
              {(visibleCurrentPhotos.length > 0 || pendingImages.length > 0) && (
                <div className="admin-photo-library" aria-label="Accommodation photos">
                  {visibleCurrentPhotos.map((photo, index) => {
                    const markedForRemoval = photo.id
                      ? removeImageIds.includes(photo.id)
                      : form.removeLegacyImage;
                    return (
                      <figure key={photo.id || `legacy-${index}`} className={`admin-photo-item ${markedForRemoval ? 'is-marked-removal' : ''}`}>
                        <img src={photo.src} alt={`Saved accommodation photo ${index + 1}`} />
                        <figcaption>{markedForRemoval ? 'Will be removed' : 'Saved photo'}</figcaption>
                        <button type="button" className="admin-photo-action" onClick={() => toggleSavedImageRemoval(photo)}>
                          {markedForRemoval ? 'Keep photo' : 'Remove on save'}
                        </button>
                      </figure>
                    );
                  })}
                  {pendingImages.map((photo) => (
                    <figure key={photo.key} className="admin-photo-item is-new-photo">
                      <img src={photo.previewUrl} alt={`New photo: ${photo.file.name}`} />
                      <figcaption>{photo.file.name}</figcaption>
                      <button type="button" className="admin-photo-action" onClick={() => removePendingImage(photo.key)}>Remove photo</button>
                    </figure>
                  ))}
                </div>
              )}
            </div>
            <p className="admin-field-help">Leave both capacity fields blank if capacity is not specified.</p>
            <div className="admin-accommodation-form-actions">
              <button type="button" className="admin-btn admin-btn-secondary" onClick={closeDialog}>Cancel</button>
              <button type="submit" className="admin-btn admin-btn-primary" disabled={isSaving}>
                {isSaving ? 'Saving…' : modal.item ? 'Save changes' : 'Create accommodation'}
              </button>
            </div>
          </form>
        </AccommodationDialog>
      )}

      {modal?.type === 'status' && (
        <AccommodationDialog title={modal.active ? 'Activate accommodation?' : 'Hide accommodation?'} onClose={() => setModal(null)}>
          <div className="admin-confirm-dialog-body">
            <p>{modal.active
              ? `“${modal.item.name}” will appear in the public accommodation catalog.`
              : `“${modal.item.name}” will be hidden from the public catalog. You can activate it again later.`}</p>
            <div className="admin-accommodation-form-actions">
              <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setModal(null)}>Cancel</button>
              <button type="button" className="admin-btn admin-btn-primary" disabled={busyId === modal.item.id} onClick={confirmStatusChange}>
                {busyId === modal.item.id ? 'Saving…' : modal.active ? 'Activate' : 'Hide from site'}
              </button>
            </div>
          </div>
        </AccommodationDialog>
      )}

      {modal?.type === 'delete' && (
        <AccommodationDialog title="Delete accommodation permanently?" onClose={() => setModal(null)}>
          <div className="admin-confirm-dialog-body">
            <p>“{modal.item.name}” and its stored photos will be removed permanently. This cannot be undone.</p>
            <div className="admin-accommodation-form-actions">
              <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setModal(null)}>Cancel</button>
              <button type="button" className="admin-btn admin-btn-danger" disabled={busyId === modal.item.id} onClick={confirmDelete}>
                {busyId === modal.item.id ? 'Deleting…' : 'Delete permanently'}
              </button>
            </div>
          </div>
        </AccommodationDialog>
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default AdminAccommodationManager;
