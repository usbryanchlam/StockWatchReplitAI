import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import StockSearch from '../components/StockSearch';
import Watchlist from '../components/Watchlist';
import Alerts from '../components/Alerts';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('watchlist');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [selectedSymbol, setSelectedSymbol] = useState('');

  const handleStockAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleSetAlert = (symbol) => {
    setSelectedSymbol(symbol);
    setActiveTab('alerts');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-bold text-secondary mb-2">
            Welcome back, {user?.name}
          </h2>
          <p style={{ color: 'var(--color-text-muted)' }}>Track your stocks and manage alerts</p>
        </div>

        <StockSearch onStockAdded={handleStockAdded} />

        <div className="mt-8">
          <div className="border-b mb-6" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab('watchlist')}
                className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                  activeTab === 'watchlist'
                    ? 'border-primary text-primary'
                    : 'border-transparent hover:text-primary'
                }`}
                style={activeTab !== 'watchlist' ? { color: 'var(--color-text-muted)' } : {}}
              >
                Watchlist
              </button>
              <button
                onClick={() => setActiveTab('alerts')}
                className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                  activeTab === 'alerts'
                    ? 'border-primary text-primary'
                    : 'border-transparent hover:text-primary'
                }`}
                style={activeTab !== 'alerts' ? { color: 'var(--color-text-muted)' } : {}}
              >
                Price Alerts
              </button>
            </div>
          </div>

          {activeTab === 'watchlist' ? (
            <Watchlist key={refreshTrigger} onSetAlert={handleSetAlert} />
          ) : (
            <Alerts initialSymbol={selectedSymbol} />
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
