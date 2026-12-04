import FormField from './FormField';
import { formatPKR } from '../constants';

const FIELDS = [
  { name: 'transport', label: 'Transportation (Rs)' },
  { name: 'accommodation', label: 'Accommodation (Rs)' },
  { name: 'food', label: 'Food (Rs)' },
  { name: 'activities', label: 'Activities (Rs)' },
];

export const calcTotal = (budget) =>
  FIELDS.reduce((sum, f) => sum + (Number(budget?.[f.name]) || 0), 0);

// Controlled: the parent owns `budget` and `travellers`.
export default function BudgetCalculator({ budget, travellers, onChange }) {
  const total = calcTotal(budget);
  const people = Math.max(1, Number(travellers) || 1);

  return (
    <div className="budget">
      <div className="grid-2">
        {FIELDS.map((f) => (
          <FormField
            key={f.name}
            label={f.label}
            name={`budget-${f.name}`}
            type="number"
            min="0"
            inputMode="numeric"
            value={budget[f.name]}
            onChange={(e) => onChange({ ...budget, [f.name]: e.target.value })}
          />
        ))}
      </div>
      <div className="budget-result" aria-live="polite">
        <div>
          <span className="muted">Total trip cost</span>
          <strong>{formatPKR(total)}</strong>
        </div>
        <div>
          <span className="muted">Cost per traveller ({people})</span>
          <strong>{formatPKR(Math.round(total / people))}</strong>
        </div>
      </div>
    </div>
  );
}
