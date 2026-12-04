import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useFavorites from '../hooks/useFavorites';
import { getDestinations } from '../services/api';
import DestinationCard from '../components/DestinationCard';
import Loader from '../components/Loader';
import Alert from '../components/Alert';

export default function Home() {
  const { data, loading, error } = useFetch(() => getDestinations(), []);
  const { favoriteIds, toggle, notice, clearNotice } = useFavorites();
  const featured = (data || []).slice(0, 3);

  return (
    <>
      <section className="hero">
        <svg className="ridge" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 220V150l140-70 110 60 150-110 130 100 120-70 160 120 140-90 150 80 100-50v200z" fill="#124c50" />
          <path d="M0 220v-40l180-60 140 50 200-90 160 100 180-80 140 70 200-40v90z" fill="#0d3a3d" />
        </svg>
        <div className="container hero-inner">
          <h1>From Hunza to Mohenjo-daro, plan every day of your trip.</h1>
          <p>Browse destinations across Pakistan, build a day-wise itinerary and see your total cost before you leave home.</p>
          <div className="row">
            <Link to="/destinations" className="btn btn-accent">Explore destinations</Link>
            <Link to="/trips/new" className="btn btn-ghost">Plan a trip</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Popular destinations</h2>
        <Alert type={notice?.type} message={notice?.text} onClose={clearNotice} />
        {loading && <Loader text="Loading destinations..." />}
        {error && <Alert type="error" message={error} />}
        <div className="grid-cards">
          {featured.map((d) => (
            <DestinationCard key={d._id} destination={d} isFavorite={favoriteIds.includes(d._id)} onToggleFavorite={toggle} />
          ))}
        </div>
      </section>

      <section className="container section steps">
        <h2>How TripTales works</h2>
        <ol>
          <li><strong>Pick a place.</strong> Search by name or filter by region and category.</li>
          <li><strong>Build the plan.</strong> Set dates and travellers, then add activities for each day.</li>
          <li><strong>Know the cost.</strong> Enter transport, stay, food and activity costs to get the total and per-person price.</li>
        </ol>
      </section>
    </>
  );
}
