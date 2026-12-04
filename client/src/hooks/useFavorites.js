import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from './useAuth';
import { getFavorites, addFavorite, removeFavorite, getErrorMessage } from '../services/api';

// Custom hook that manages the logged-in user's favourite destinations
export default function useFavorites() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(!!user);
  const [notice, setNotice] = useState(null); // { type, text }

  useEffect(() => {
    if (!user) {
      setFavorites([]);
      setLoading(false);
      return;
    }
    getFavorites()
      .then((res) => setFavorites(res.data))
      .catch((err) => setNotice({ type: 'error', text: getErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [user]);

  const favoriteIds = favorites.map((d) => d._id);

  const toggle = useCallback(
    async (destination) => {
      if (!user) {
        navigate('/login');
        return;
      }
      const isFav = favorites.some((d) => d._id === destination._id);
      try {
        if (isFav) {
          await removeFavorite(destination._id);
          setFavorites((list) => list.filter((d) => d._id !== destination._id));
          setNotice({ type: 'success', text: `${destination.name} removed from favourites` });
        } else {
          await addFavorite(destination._id);
          setFavorites((list) => [...list, destination]);
          setNotice({ type: 'success', text: `${destination.name} added to favourites` });
        }
      } catch (err) {
        setNotice({ type: 'error', text: getErrorMessage(err) });
      }
    },
    [user, favorites, navigate]
  );

  return { favorites, favoriteIds, loading, notice, clearNotice: () => setNotice(null), toggle };
}
