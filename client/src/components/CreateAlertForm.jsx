import React, { useState, useEffect } from 'react';
import { alertsAPI } from '../services/api';
import StockSymbolInput from './StockSymbolInput';

const CreateAlertForm = ({ onAlertCreated, initialSymbol = '' }) => {
  const [symbol, setSymbol] = useState(initialSymbol);
  const [targetPrice, setTargetPrice] = useState('');
  const [condition, setCondition] = useState('above');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialSymbol) {
      setSymbol(initialSymbol);
    }
  }, [initialSymbol]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!symbol.trim() || !targetPrice) {
      alert('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await alertsAPI.createAlert(symbol.toUpperCase(), parseFloat(targetPrice), condition);
      setSymbol('');
      setTargetPrice('');
      setCondition('above');
      onAlertCreated();
    } catch (error) {
      console.error('Create alert error:', error);
      alert(error.response?.data?.error || 'Failed to create alert');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="font-serif text-xl font-semibold mb-4">Create Price Alert</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-text-muted)' }}>Stock Symbol</label>
            <StockSymbolInput
              value={symbol}
              onChange={setSymbol}
              placeholder="Select from watchlist or search..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-text-muted)' }}>Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="input"
            >
              <option value="above">Goes Above</option>
              <option value="below">Goes Below</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-text-muted)' }}>Target Price</label>
            <input
              type="number"
              step="0.01"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              placeholder="150.00"
              className="input"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Alert'}
        </button>
      </form>
    </div>
  );
};

export default CreateAlertForm;
