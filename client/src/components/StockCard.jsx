import React from 'react';

const StockCard = ({ item, onRemove }) => {
  const { symbol, company_name, quote } = item;

  if (!quote) {
    return (
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-mono font-bold text-lg">{symbol}</h3>
            <p className="text-sm text-gray-500">{company_name}</p>
          </div>
          <button onClick={onRemove} className="text-warning hover:text-red-700">
            ✕
          </button>
        </div>
        <p className="text-sm text-gray-500">No data available</p>
      </div>
    );
  }

  const currentPrice = quote.current_price;
  const previousClose = quote.previous_close;
  const change = quote.change;
  const percentChange = quote.percent_change;
  const isPositive = change >= 0;

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-mono font-bold text-lg">{symbol}</h3>
          <p className="text-sm text-gray-500">{company_name}</p>
        </div>
        <button onClick={onRemove} className="text-warning hover:text-red-700">
          ✕
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <span className="text-sm text-gray-600">Current Price</span>
          <span className="font-mono text-2xl font-bold">${currentPrice?.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Previous Close</span>
          <span className="font-mono text-sm">${previousClose?.toFixed(2)}</span>
        </div>

        <div className={`flex justify-between items-center pt-2 border-t ${isPositive ? 'text-success' : 'text-warning'}`}>
          <span className="text-sm font-medium">Change</span>
          <div className="text-right">
            <div className="font-mono font-semibold">
              {isPositive ? '+' : ''}{change?.toFixed(2)}
            </div>
            <div className="font-mono text-sm">
              {isPositive ? '+' : ''}{percentChange?.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockCard;
