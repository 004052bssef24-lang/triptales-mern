import FormField from './FormField';
import { REGIONS } from '../constants';

// Controlled search box + region/category filters. State lives in the parent page.
export default function SearchFilterBar({ search, region, category, categories = [], onSearch, onRegion, onCategory, onClear }) {
  return (
    <div className="filter-bar" role="search">
      <FormField label="Search by name" name="search" type="search" placeholder="e.g. Hunza" value={search} onChange={(e) => onSearch(e.target.value)} />
      <FormField label="Region" name="region" as="select" value={region} onChange={(e) => onRegion(e.target.value)}>
        <option value="">All regions</option>
        {REGIONS.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </FormField>
      <FormField label="Category" name="category" as="select" value={category} onChange={(e) => onCategory(e.target.value)}>
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>{c.name}</option>
        ))}
      </FormField>
      <button type="button" className="btn btn-light" onClick={onClear}>Clear filters</button>
    </div>
  );
}
