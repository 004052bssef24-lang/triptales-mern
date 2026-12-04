import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useFavorites from '../hooks/useFavorites';
import { getDestination } from '../services/api';
import { formatPKR } from '../constants';
import Loader from '../components/Loader';
import Alert from '../components/Alert';

export default function DestinationDetails() {
  const { id } = useParams();
  const { data: d, loading, error } = useFetch(() => getDestination(id), [id]);
  const { favoriteIds, toggle, notice, clearNotice } = useFavorites();

  if (loading) return <div className="container section"><Loader text="Loading destination..." /></div>;
  if (error) {
    return (
      <div className="container section">
        <Alert type="error" message={error} />
        <Link to="/destinations" className="btn btn-light">Back to destinations</Link>
      </div>
    );
  }

  const isFav = favoriteIds.includes(d._id);
  return (
    <div className="container section details">
      <Link to="/destinations" className="back-link">Back to destinations</Link>
      <img className="details-img" src={d.image || 'https://picsum.photos/seed/triptales/800/500'} alt={`${d.name}, ${d.region}`} />
      <div className="chips">
        <span className="chip">{d.region}</span>
        {d.category?.name && <span className="chip chip-alt">{d.category.name}</span>}
      </div>
      <h1>{d.name}</h1>
      <p className="lead">{d.description}</p>
      <Alert type={notice?.type} message={notice?.text} onClose={clearNotice} />

      <div className="grid-2">
        <section>
          <h2>Popular attractions</h2>
          {d.attractions?.length ? <ul className="bullets">{d.attractions.map((a) => <li key={a}>{a}</li>)}</ul> : <p className="muted">No attractions listed yet.</p>}
        </section>
        <section>
          <h2>Recommended activities</h2>
          {d.activities?.length ? <ul className="bullets">{d.activities.map((a) => <li key={a}>{a}</li>)}</ul> : <p className="muted">No activities listed yet.</p>}
        </section>
      </div>

      <p className="cost">Estimated cost: <strong>{formatPKR(d.estimatedCost)}</strong> per person per day</p>
      <div className="row">
        <Link to={`/trips/new?destination=${d._id}`} className="btn btn-primary">Plan a trip here</Link>
        <button type="button" className={`btn ${isFav ? 'btn-accent' : 'btn-light'}`} onClick={() => toggle(d)} aria-pressed={isFav}>
          {isFav ? 'Saved to favourites' : 'Save to favourites'}
        </button>
      </div>
    </div>
  );
}
