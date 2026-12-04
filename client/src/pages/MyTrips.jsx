import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { getTrips, deleteTrip, getErrorMessage } from '../services/api';
import TripCard from '../components/TripCard';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import Alert from '../components/Alert';
import EmptyState from '../components/EmptyState';
import FormField from '../components/FormField';

export default function MyTrips() {
  const location = useLocation();
  const { data: trips, loading, error, reload } = useFetch(() => getTrips(), []);
  const [search, setSearch] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [notice, setNotice] = useState(location.state?.message ? { type: 'success', text: location.state.message } : null);

  const visible = (trips || []).filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));

  const confirmDelete = async () => {
    try {
      await deleteTrip(toDelete._id);
      setNotice({ type: 'success', text: 'Trip deleted' });
      reload();
    } catch (err) {
      setNotice({ type: 'error', text: getErrorMessage(err) });
    }
    setToDelete(null);
  };

  return (
    <div className="container section">
      <div className="page-head">
        <h1>My trips</h1>
        <Link to="/trips/new" className="btn btn-primary">Plan a new trip</Link>
      </div>
      <Alert type={notice?.type} message={notice?.text} onClose={() => setNotice(null)} />
      {error && <Alert type="error" message={error} />}
      {loading ? (
        <Loader text="Loading your trips..." />
      ) : (trips || []).length === 0 ? (
        <EmptyState title="No trips yet" text="Plan your first trip and it will show up here." actionLabel="Plan a trip" actionTo="/trips/new" />
      ) : (
        <>
          <FormField label="Search my trips" name="trip-search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
          {visible.length === 0 ? (
            <EmptyState title="No trips match your search" />
          ) : (
            <div className="grid-cards">
              {visible.map((t) => (
                <TripCard key={t._id} trip={t} onDelete={setToDelete} />
              ))}
            </div>
          )}
        </>
      )}
      <ConfirmDialog open={!!toDelete} message={`Delete the trip "${toDelete?.name}"? This cannot be undone.`} onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
    </div>
  );
}
