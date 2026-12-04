import { Link } from 'react-router-dom';
import { formatPKR } from '../constants';

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function TripCard({ trip, onDelete }) {
  return (
    <article className="card trip-card">
      <div className="card-body">
        <h3>{trip.name}</h3>
        <p className="muted">
          {trip.destination?.name || 'Destination removed'}, {trip.destination?.region}
        </p>
        <dl className="facts">
          <div><dt>Dates</dt><dd>{fmt(trip.startDate)} to {fmt(trip.endDate)}</dd></div>
          <div><dt>Travellers</dt><dd>{trip.travellers}</dd></div>
          <div><dt>Activities planned</dt><dd>{trip.itinerary?.length || 0}</dd></div>
          <div><dt>Total cost</dt><dd>{formatPKR(trip.totalCost)}</dd></div>
          <div><dt>Per traveller</dt><dd>{formatPKR(trip.costPerTraveller)}</dd></div>
        </dl>
        <div className="row">
          <Link to={`/trips/${trip._id}/edit`} className="btn btn-primary btn-sm">Edit</Link>
          <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(trip)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
