import { useState } from 'react';
import FormField from './FormField';
import ConfirmDialog from './ConfirmDialog';

// Day-wise itinerary. items = [{ day, activity }]
export default function ItineraryEditor({ items, onChange, maxDay = 30 }) {
  const [day, setDay] = useState(1);
  const [activity, setActivity] = useState('');
  const [error, setError] = useState('');
  const [removeIndex, setRemoveIndex] = useState(null);

  const add = () => {
    if (!activity.trim()) return setError('Type an activity first');
    if (day < 1 || day > maxDay) return setError(`Day must be between 1 and ${maxDay}`);
    setError('');
    onChange([...items, { day: Number(day), activity: activity.trim() }]);
    setActivity('');
  };

  const confirmRemove = () => {
    onChange(items.filter((_, i) => i !== removeIndex));
    setRemoveIndex(null);
  };

  // Group by day for display, keeping the original index for removal
  const days = [...new Set(items.map((i) => i.day))].sort((a, b) => a - b);

  return (
    <div className="itinerary">
      <div className="itinerary-add">
        <FormField label="Day" name="itin-day" type="number" min="1" max={maxDay} value={day} onChange={(e) => setDay(e.target.value)} />
        <FormField
          label="Activity"
          name="itin-activity"
          placeholder="e.g. Visit Baltit Fort"
          value={activity}
          error={error}
          onChange={(e) => setActivity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
        />
        <button type="button" className="btn btn-primary" onClick={add}>Add activity</button>
      </div>

      {items.length === 0 ? (
        <p className="muted">No activities yet. Add your first one above.</p>
      ) : (
        days.map((d) => (
          <div key={d} className="itin-day">
            <h4>Day {d}</h4>
            <ul>
              {items.map((it, index) =>
                it.day === d ? (
                  <li key={it._id || `${d}-${index}`}>
                    <span>{it.activity}</span>
                    <button type="button" className="btn btn-light btn-sm" onClick={() => setRemoveIndex(index)} aria-label={`Remove ${it.activity}`}>
                      Remove
                    </button>
                  </li>
                ) : null
              )}
            </ul>
          </div>
        ))
      )}

      <ConfirmDialog
        open={removeIndex !== null}
        message="Remove this activity from the itinerary?"
        confirmLabel="Remove"
        onConfirm={confirmRemove}
        onCancel={() => setRemoveIndex(null)}
      />
    </div>
  );
}
