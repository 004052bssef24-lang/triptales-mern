import { useState } from 'react';
import useFavorites from '../hooks/useFavorites';
import DestinationCard from '../components/DestinationCard';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import Alert from '../components/Alert';
import EmptyState from '../components/EmptyState';

export default function Favorites() {
  const { favorites, favoriteIds, loading, notice, clearNotice, toggle } = useFavorites();
  const [toRemove, setToRemove] = useState(null);

  const confirmRemove = async () => {
    await toggle(toRemove);
    setToRemove(null);
  };

  return (
    <div className="container section">
      <h1>My favourite destinations</h1>
      <Alert type={notice?.type} message={notice?.text} onClose={clearNotice} />
      {loading ? (
        <Loader text="Loading favourites..." />
      ) : favorites.length === 0 ? (
        <EmptyState title="No favourites yet" text="Tap Save on any destination to keep it here." actionLabel="Explore destinations" actionTo="/destinations" />
      ) : (
        <div className="grid-cards">
          {favorites.map((d) => (
            <DestinationCard key={d._id} destination={d} isFavorite={favoriteIds.includes(d._id)} onToggleFavorite={setToRemove} />
          ))}
        </div>
      )}
      <ConfirmDialog open={!!toRemove} message={`Remove ${toRemove?.name} from your favourites?`} confirmLabel="Remove" onConfirm={confirmRemove} onCancel={() => setToRemove(null)} />
    </div>
  );
}
