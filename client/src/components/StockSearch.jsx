import React, { useState, useEffect } from 'react';
import { stocksAPI, watchlistAPI } from '../services/api';

const StockSearch = ({ onStockAdded }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmedQuery = query.trim();
    
    if (trimmedQuery.length < 2) {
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
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleAddToWatchlist = async (symbol, description) => {
    try {
      await watchlistAPI.addToWatchlist(symbol, description);
      alert(`${symbol} added to watchlist`);
      setResults([]);
      setQuery('');
      if (onStockAdded) {
        onStockAdded();
      }
    } catch (error) {
      console.error('Add to watchlist error:', error);
      alert(error.response?.data?.error || 'Failed to add to watchlist');
    }
  };

  return (
    <div className="card">
      <h3 className="font-serif text-xl font-semibold mb-4">Search Stocks</h3>
      
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value.toUpperCase())}
          placeholder="Type at least 2 characters to search..."
          className="input"
          style={{ textTransform: 'uppercase' }}
        />
        {loading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
          </div>
        )}
      </div>

      {results.length > 0 && (
        <div className="mt-4 border rounded-lg divide-y" style={{ borderColor: 'var(--color-border)' }}>
          {results.map((stock) => (
            <div key={stock.symbol} className="p-3 hover:opacity-90 flex justify-between items-center" style={{ borderColor: 'var(--color-border)' }}>
              <div>
                <span className="font-mono font-semibold text-secondary">{stock.symbol}</span>
                <span className="ml-3" style={{ color: 'var(--color-text-muted)' }}>{stock.description}</span>
              </div>
              <button
                onClick={() => handleAddToWatchlist(stock.symbol, stock.description)}
                className="btn btn-outline text-sm"
              >
                Add to Watchlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StockSearch;
