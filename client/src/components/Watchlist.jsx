import React, { useState, useEffect } from 'react';
import { watchlistAPI } from '../services/api';
import StockCard from './StockCard';

const Watchlist = ({ onSetAlert }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlist = async () => {
    try {
      const response = await watchlistAPI.getWatchlist();
      setWatchlist(response.data.watchlist || []);
    } catch (error) {
      console.error('Fetch watchlist error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const handleRemove = async (itemId) => {
    try {
      await watchlistAPI.removeFromWatchlist(itemId);
      setWatchlist(watchlist.filter(item => item.id !== itemId));
    } catch (error) {
      console.error('Remove error:', error);
      alert('Failed to remove from watchlist');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading watchlist...</div>;
  }

  if (watchlist.length === 0) {
    return (
      <div className="card text-center py-12">
        <p style={{ color: 'var(--color-text-muted)' }}>Your watchlist is empty. Search for stocks to add them.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {watchlist.map((item) => (
        <StockCard
          key={item.id}
          item={item}
          onRemove={() => handleRemove(item.id)}
          onSetAlert={onSetAlert}
        />
      ))}
    </div>
  );
};

export default Watchlist;
