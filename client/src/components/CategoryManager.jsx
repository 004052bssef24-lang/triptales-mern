import { useState } from 'react';
import FormField from './FormField';
import Alert from './Alert';
import ConfirmDialog from './ConfirmDialog';
import EmptyState from './EmptyState';
import { createCategory, updateCategory, deleteCategory, getErrorMessage } from '../services/api';

// Admin: add, rename and delete categories
export default function CategoryManager({ categories, onChanged }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editing, setEditing] = useState(null); // category being edited
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const reset = () => {
    setName('');
    setDescription('');
    setEditing(null);
    setError('');
  };

  const startEdit = (c) => {
    setEditing(c);
    setName(c.name);
    setDescription(c.description || '');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError('Category name must be at least 2 characters');
    setSaving(true);
    try {
      if (editing) await updateCategory(editing._id, { name, description });
      else await createCategory({ name, description });
      setNotice({ type: 'success', text: editing ? 'Category updated' : 'Category added' });
      reset();
      onChanged();
    } catch (err) {
      setError(getErrorMessage(err)); // typed text stays in the form
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    try {
      await deleteCategory(toDelete._id);
      setNotice({ type: 'success', text: `"${toDelete.name}" deleted` });
      onChanged();
    } catch (err) {
      setNotice({ type: 'error', text: getErrorMessage(err) });
    }
    setToDelete(null);
  };

  return (
    <div>
      <Alert type={notice?.type} message={notice?.text} onClose={() => setNotice(null)} />

      <form onSubmit={handleSubmit} noValidate className="form-card">
        <h3>{editing ? 'Edit category' : 'Add a category'}</h3>
        <div className="grid-2">
          <FormField label="Category name" name="cat-name" value={name} onChange={(e) => setName(e.target.value)} error={error} />
          <FormField label="Description (optional)" name="cat-desc" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="row-end">
          {editing && <button type="button" className="btn btn-light" onClick={reset}>Cancel</button>}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : editing ? 'Save changes' : 'Add category'}
          </button>
        </div>
      </form>

      {categories.length === 0 ? (
        <EmptyState title="No categories yet" text="Add a category above to organise destinations." />
      ) : (
        <ul className="list-rows">
          {categories.map((c) => (
            <li key={c._id}>
              <div>
                <strong>{c.name}</strong>
                {c.description && <div className="muted">{c.description}</div>}
              </div>
              <div className="row">
                <button type="button" className="btn btn-light btn-sm" onClick={() => startEdit(c)}>Edit</button>
                <button type="button" className="btn btn-danger btn-sm" onClick={() => setToDelete(c)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={!!toDelete}
        message={`Delete the category "${toDelete?.name}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
