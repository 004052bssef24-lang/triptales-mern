import { useState, useEffect } from 'react';
import { getErrorMessage } from '../services/api';

// Custom hook: loads data when the page opens (and when deps change).
// Usage: const { data, loading, error, reload } = useFetch(() => getTrips(), []);
export default function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');
    fetcher()
      .then((res) => !ignore && setData(res.data))
      .catch((err) => !ignore && setError(getErrorMessage(err)))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true; // avoids updating state after the page is closed
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  return { data, loading, error, reload: () => setTick((t) => t + 1) };
}
