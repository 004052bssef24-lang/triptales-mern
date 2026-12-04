import { useState } from 'react';
import FormField from './FormField';
import Alert from './Alert';
import ItineraryEditor from './ItineraryEditor';
import BudgetCalculator from './BudgetCalculator';

const toInputDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

// Create / edit trip form. Parent passes initial values, destinations and onSubmit.
export default function TripForm({ initial, destinations, onSubmit, submitLabel = 'Save trip' }) {
  const [form, setForm] = useState({
    name: initial?.name || '',
    destination: initial?.destination?._id || initial?.destination || '',
    startDate: toInputDate(initial?.startDate),
    endDate: toInputDate(initial?.endDate),
    travellers: initial?.travellers || 1,
  });
  const [itinerary, setItinerary] = useState(initial?.itinerary || []);
  const [budget, setBudget] = useState({
    transport: initial?.budget?.transport ?? 0,
    accommodation: initial?.budget?.accommodation ?? 0,
    food: initial?.budget?.food ?? 0,
    activities: initial?.budget?.activities ?? 0,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Trip name must be at least 2 characters';
    if (!form.destination) e.destination = 'Choose a destination';
    if (!form.startDate) e.startDate = 'Choose a start date';
    if (!form.endDate) e.endDate = 'Choose an end date';
    if (form.startDate && form.endDate && form.endDate < form.startDate) e.endDate = 'End date cannot be before the start date';
    if (!(Number(form.travellers) >= 1)) e.travellers = 'At least 1 traveller';
    if (Object.values(budget).some((v) => Number(v) < 0)) e.budget = 'Budget amounts cannot be negative';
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
        travellers: Number(form.travellers),
        itinerary: itinerary.map(({ day, activity }) => ({ day, activity })),
        budget: Object.fromEntries(Object.entries(budget).map(([k, v]) => [k, Number(v) || 0])),
      });
    } catch (err) {
      setServerError(err.message); // typed data stays in the form
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="form-card">
      <Alert type="error" message={serverError} onClose={() => setServerError('')} />

      <h2>Trip details</h2>
      <div className="grid-2">
        <FormField label="Trip name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Summer in Hunza" />
        <FormField label="Destination" name="destination" as="select" value={form.destination} onChange={handleChange} error={errors.destination}>
          <option value="">Select a destination</option>
          {destinations.map((d) => (
            <option key={d._id} value={d._id}>{d.name}</option>
          ))}
        </FormField>
        <FormField label="Start date" name="startDate" type="date" value={form.startDate} onChange={handleChange} error={errors.startDate} />
        <FormField label="End date" name="endDate" type="date" value={form.endDate} onChange={handleChange} error={errors.endDate} />
        <FormField label="Number of travellers" name="travellers" type="number" min="1" value={form.travellers} onChange={handleChange} error={errors.travellers} />
      </div>

      <h2>Day-wise itinerary</h2>
      <ItineraryEditor items={itinerary} onChange={setItinerary} />

      <h2>Budget</h2>
      {errors.budget && <p className="field-error">{errors.budget}</p>}
      <BudgetCalculator budget={budget} travellers={form.travellers} onChange={setBudget} />

      <div className="row-end">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
