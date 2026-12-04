import { Link } from 'react-router-dom';
import { formatPKR } from '../constants';

export default function DestinationCard({ destination, isFavorite, onToggleFavorite }) {
  const { _id, name, region, image, category, estimatedCost } = destination;
  return (
    <article className="card dest-card">
      <Link to={`/destinations/${_id}`} className="card-img-link">
        <img src={image || 'https://picsum.photos/seed/triptales/800/500'} alt={`${name}, ${region}`} loading="lazy" />
      </Link>
      <div className="card-body">
        <div className="chips">
          <span className="chip">{region}</span>
          {category?.name && <span className="chip chip-alt">{category.name}</span>}
        </div>
        <h3><Link to={`/destinations/${_id}`}>{name}</Link></h3>
        <p className="muted">From {formatPKR(estimatedCost)} per person per day</p>
        <div className="row">
          <Link to={`/destinations/${_id}`} className="btn btn-primary btn-sm">View details</Link>
          {onToggleFavorite && (
            <button
              type="button"
              className={`btn btn-sm ${isFavorite ? 'btn-accent' : 'btn-light'}`}
              onClick={() => onToggleFavorite(destination)}
              aria-pressed={isFavorite}
            >
              {isFavorite ? 'Saved' : 'Save'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
