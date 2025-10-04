import React, { useState } from 'react';
import { stocksAPI, watchlistAPI } from '../services/api';

const StockSearch = ({ onStockAdded }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await stocksAPI.search(query);
      setResults(response.data.results || []);
    } catch (error) {
      console.error('Search error:', error);
      alert('Failed to search stocks');
    } finally {
      setLoading(false);
    }
  };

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
      
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter stock symbol or company name..."
          className="input flex-1"
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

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
