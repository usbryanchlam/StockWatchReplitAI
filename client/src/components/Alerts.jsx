import React, { useState, useEffect } from 'react';
import { alertsAPI } from '../services/api';
import CreateAlertForm from './CreateAlertForm';

const Alerts = ({ initialSymbol = '' }) => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    try {
      const response = await alertsAPI.getAlerts();
      setAlerts(response.data.alerts || []);
    } catch (error) {
      console.error('Fetch alerts error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handleDelete = async (alertId) => {
    try {
      await alertsAPI.deleteAlert(alertId);
      setAlerts(alerts.filter(alert => alert.id !== alertId));
    } catch (error) {
      console.error('Delete alert error:', error);
      alert('Failed to delete alert');
    }
  };

  const handleAlertCreated = () => {
    fetchAlerts();
  };

  if (loading) {
    return <div className="text-center py-8">Loading alerts...</div>;
  }

  return (
    <div className="space-y-6">
      <CreateAlertForm onAlertCreated={handleAlertCreated} initialSymbol={initialSymbol} />

      {alerts.length === 0 ? (
        <div className="card text-center py-12">
          <p style={{ color: 'var(--color-text-muted)' }}>No active alerts. Create one to get notified when stocks hit your target price.</p>
        </div>
      ) : (
        <div className="card">
          <h3 className="font-serif text-xl font-semibold mb-4">Active Alerts</h3>
          <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {alerts.map((alert) => (
              <div key={alert.id} className="py-4 flex justify-between items-center">
                <div>
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-bold text-lg">{alert.symbol}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      alert.condition === 'above' ? 'bg-success text-white' : 'bg-warning text-white'
                    }`}>
                      {alert.condition === 'above' ? '≥' : '≤'} ${alert.target_price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    Alert when price goes {alert.condition} ${alert.target_price.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(alert.id)}
                  className="text-warning hover:opacity-80"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Alerts;
