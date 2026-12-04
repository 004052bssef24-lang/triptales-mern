import { useState } from 'react';
import FormField from './FormField';
import Alert from './Alert';
import { REGIONS } from '../constants';

const empty = { name: '', region: '', category: '', image: '', description: '', attractions: '', activities: '', estimatedCost: '' };

// Admin add / edit destination form. attractions & activities are typed as comma-separated text.
export default function DestinationForm({ initial, categories, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? {
          name: initial.name,
          region: initial.region,
          category: initial.category?._id || initial.category || '',
          image: initial.image || '',
          description: initial.description,
          attractions: (initial.attractions || []).join(', '),
          activities: (initial.activities || []).join(', '),
          estimatedCost: initial.estimatedCost ?? '',
        }
      : empty
  );
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const toList = (s) => s.split(',').map((x) => x.trim()).filter(Boolean);

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.region) e.region = 'Choose a region';
    if (!form.category) e.category = 'Choose a category';
    if (form.description.trim().length < 20) e.description = 'Description must be at least 20 characters';
    if (form.image && !/^https?:\/\//i.test(form.image)) e.image = 'Image must be a link starting with http:// or https://';
    if (form.estimatedCost === '' || Number(form.estimatedCost) < 0) e.estimatedCost = 'Enter a cost of 0 or more';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setSubmitting(true);
    setServerError('');
    try {
      await onSubmit({
        ...form,
        attractions: toList(form.attractions),
        activities: toList(form.activities),
        estimatedCost: Number(form.estimatedCost),
      });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="form-card">
      <h3>{initial ? `Edit ${initial.name}` : 'Add a destination'}</h3>
      <Alert type="error" message={serverError} onClose={() => setServerError('')} />
      <div className="grid-2">
        <FormField label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
        <FormField label="Estimated cost (Rs per person per day)" name="estimatedCost" type="number" min="0" value={form.estimatedCost} onChange={handleChange} error={errors.estimatedCost} />
        <FormField label="Region" name="region" as="select" value={form.region} onChange={handleChange} error={errors.region}>
          <option value="">Select a region</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </FormField>
        <FormField label="Category" name="category" as="select" value={form.category} onChange={handleChange} error={errors.category}>
          <option value="">Select a category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </FormField>
      </div>
      <FormField label="Image link" name="image" type="url" placeholder="https://..." value={form.image} onChange={handleChange} error={errors.image} />
      <FormField label="Description" name="description" as="textarea" rows="4" value={form.description} onChange={handleChange} error={errors.description} />
      <FormField label="Popular attractions" name="attractions" hint="Separate with commas" value={form.attractions} onChange={handleChange} />
      <FormField label="Recommended activities" name="activities" hint="Separate with commas" value={form.activities} onChange={handleChange} />
      <div className="row-end">
        {onCancel && <button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button>}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : initial ? 'Save changes' : 'Add destination'}
        </button>
      </div>
    </form>
  );
}
