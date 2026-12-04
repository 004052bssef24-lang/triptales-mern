import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getDestinations, getTrip, createTrip, updateTrip, getErrorMessage } from '../services/api';
import TripForm from '../components/TripForm';
import Loader from '../components/Loader';
import Alert from '../components/Alert';

// Used for BOTH "new trip" (/trips/new) and "edit trip" (/trips/:id/edit)
export default function TripPlanner() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const requests = [getDestinations()];
    if (id) requests.push(getTrip(id));
    Promise.all(requests)
      .then(([dest, tripRes]) => {
        setDestinations(dest.data);
        if (tripRes) setTrip(tripRes.data);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      if (id) await updateTrip(id, data);
      else await createTrip(data);
    } catch (err) {
      throw new Error(getErrorMessage(err)); // TripForm shows this message
    }
    navigate('/trips', { state: { message: id ? 'Trip updated' : 'Trip saved' } });
  };

  if (loading) return <div className="container section"><Loader text="Loading planner..." /></div>;
  if (error) return <div className="container section"><Alert type="error" message={error} /></div>;

  // Pre-select a destination when coming from the details page
  const initial = trip || (params.get('destination') ? { destination: params.get('destination') } : null);

  return (
    <div className="container section narrow">
      <h1>{id ? 'Edit trip' : 'Plan a new trip'}</h1>
      <TripForm initial={initial} destinations={destinations} onSubmit={handleSubmit} submitLabel={id ? 'Save changes' : 'Save trip'} />
    </div>
  );
}
