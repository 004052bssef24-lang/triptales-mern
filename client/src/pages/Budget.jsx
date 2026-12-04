import { useState } from 'react';
import BudgetCalculator from '../components/BudgetCalculator';
import FormField from '../components/FormField';

// Stand-alone budget calculator (no login needed)
export default function Budget() {
  const [travellers, setTravellers] = useState(2);
  const [budget, setBudget] = useState({ transport: 0, accommodation: 0, food: 0, activities: 0 });

  return (
    <div className="container section narrow">
      <h1>Budget calculator</h1>
      <p className="lead">Enter your estimated costs. The total and the cost per traveller update as you type.</p>
      <div className="form-card">
        <FormField label="Number of travellers" name="travellers" type="number" min="1" value={travellers} onChange={(e) => setTravellers(e.target.value)} />
        <BudgetCalculator budget={budget} travellers={travellers} onChange={setBudget} />
      </div>
    </div>
  );
}
