import { useState, useEffect } from 'react';
import { stocksAPI } from '../services/api';

export const useStockSearch = (query, minLength = 2, debounceMs = 500) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmedQuery = query.trim();
    
    if (trimmedQuery.length < minLength) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timeoutId = setTimeout(async () => {
      try {
        const response = await stocksAPI.search(trimmedQuery);
        setResults(response.data.results || []);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [query, minLength, debounceMs]);

  return { results, loading };
};
