import { useState, useEffect } from 'react';
import { getDestinations, getCategories, getErrorMessage } from '../services/api';
import useFetch from '../hooks/useFetch';
import useFavorites from '../hooks/useFavorites';
import SearchFilterBar from '../components/SearchFilterBar';
import DestinationCard from '../components/DestinationCard';
import Loader from '../components/Loader';
import Alert from '../components/Alert';
import EmptyState from '../components/EmptyState';

export default function Explore() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [category, setCategory] = useState('');
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { data: categories } = useFetch(() => getCategories(), []);
  const { favoriteIds, toggle, notice, clearNotice } = useFavorites();

  // Reload the list whenever the search or a filter changes (small delay while typing)
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getDestinations({ search, region, category })
        .then((res) => {
          setDestinations(res.data);
          setError('');
        })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [search, region, category]);

  const clear = () => {
    setSearch('');
    setRegion('');
    setCategory('');
  };

  return (
    <div className="container section">
      <h1>Explore destinations</h1>
      <SearchFilterBar
        search={search}
        region={region}
        category={category}
        categories={categories || []}
        onSearch={setSearch}
        onRegion={setRegion}
        onCategory={setCategory}
        onClear={clear}
      />
      <Alert type={notice?.type} message={notice?.text} onClose={clearNotice} />
      {error && <Alert type="error" message={error} />}
      {loading ? (
        <Loader text="Finding destinations..." />
      ) : destinations.length === 0 ? (
        <EmptyState title="No destinations found" text="Try a different name or clear the filters." />
      ) : (
        <div className="grid-cards">
          {destinations.map((d) => (
            <DestinationCard key={d._id} destination={d} isFavorite={favoriteIds.includes(d._id)} onToggleFavorite={toggle} />
          ))}
        </div>
      )}
    </div>
  );
}
