import finnhub
from flask import current_app

class FinnhubService:
    def __init__(self):
        self.client = None
    
    def initialize(self, api_key):
        self.client = finnhub.Client(api_key=api_key)
    
    def get_quote(self, symbol):
        if not self.client:
            raise Exception("Finnhub client not initialized")
        try:
            quote = self.client.quote(symbol)
            return {
                'symbol': symbol,
                'current_price': quote.get('c'),
                'previous_close': quote.get('pc'),
                'high': quote.get('h'),
                'low': quote.get('l'),
                'open': quote.get('o'),
                'change': quote.get('d'),
                'percent_change': quote.get('dp'),
                'timestamp': quote.get('t')
            }
        except Exception as e:
            raise Exception(f"Error fetching quote for {symbol}: {str(e)}")
    
    def search_symbol(self, query):
        if not self.client:
            raise Exception("Finnhub client not initialized")
        try:
            result = self.client.symbol_lookup(query)
            stocks = []
            for item in result.get('result', [])[:10]:
                if item.get('type') == 'Common Stock':
                    stocks.append({
                        'symbol': item.get('symbol'),
                        'description': item.get('description')
                    })
            return stocks
        except Exception as e:
            raise Exception(f"Error searching symbols: {str(e)}")
    
    def get_company_profile(self, symbol):
        if not self.client:
            raise Exception("Finnhub client not initialized")
        try:
            profile = self.client.company_profile2(symbol=symbol)
            return {
                'name': profile.get('name'),
                'ticker': profile.get('ticker'),
                'exchange': profile.get('exchange'),
                'industry': profile.get('finnhubIndustry'),
                'logo': profile.get('logo'),
                'marketCap': profile.get('marketCapitalization')
            }
        except Exception as e:
            return None

finnhub_service = FinnhubService()
