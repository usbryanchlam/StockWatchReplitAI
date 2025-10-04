import React, { useState, useEffect, useRef } from 'react';
import { useStockSearch } from '../hooks/useStockSearch';
import { watchlistAPI } from '../services/api';

const StockSymbolInput = ({ value, onChange, placeholder = "Select or search stock..." }) => {
  const [query, setQuery] = useState(value || '');
  const [showDropdown, setShowDropdown] = useState(false);
  const [watchlistStocks, setWatchlistStocks] = useState([]);
  const { results: searchResults, loading } = useStockSearch(query);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setQuery(value || '');
    if (!value) {
      setShowDropdown(false);
    }
  }, [value]);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const response = await watchlistAPI.getWatchlist();
        setWatchlistStocks(response.data.watchlist || []);
      } catch (error) {
        console.error('Fetch watchlist error:', error);
      }
    };
    fetchWatchlist();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !inputRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const newValue = e.target.value.toUpperCase();
    setQuery(newValue);
    onChange(newValue);
    setShowDropdown(true);
  };

  const handleFocus = () => {
    setShowDropdown(true);
  };

  const handleSelect = (symbol) => {
    setQuery(symbol);
    onChange(symbol);
    setShowDropdown(false);
  };

  const filteredWatchlist = watchlistStocks.filter(item =>
    item.symbol.includes(query.toUpperCase())
  );

  const displayItems = query.length >= 2 ? searchResults : filteredWatchlist;

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={handleInputChange}
        onFocus={handleFocus}
        placeholder={placeholder}
        className="input"
        style={{ textTransform: 'uppercase' }}
      />
      
      {loading && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
        </div>
      )}

      {showDropdown && displayItems.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute z-10 w-full mt-1 border rounded-lg divide-y overflow-hidden shadow-lg"
          style={{
            borderColor: 'var(--color-border)',
            backgroundColor: 'hsl(210, 10%, 16%)',
            maxHeight: '300px',
            overflowY: 'auto'
          }}
        >
          {query.length < 2 && filteredWatchlist.length > 0 && (
            <div className="px-3 py-2 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
              Your Watchlist
            </div>
          )}
          {displayItems.map((item) => (
            <div
              key={item.symbol}
              onClick={() => handleSelect(item.symbol)}
              className="p-3 hover:opacity-80 cursor-pointer transition-opacity"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-mono font-semibold text-secondary">{item.symbol}</span>
                  <span className="ml-3 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    {item.description || item.name}
                  </span>
                </div>
                {item.current_price && (
                  <span className="font-mono text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    ${item.current_price.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StockSymbolInput;
