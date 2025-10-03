from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from backend.services.finnhub_service import finnhub_service

stocks_bp = Blueprint('stocks', __name__)

@stocks_bp.route('/search', methods=['GET'])
@jwt_required()
def search_stocks():
    query = request.args.get('q', '')
    
    if not query:
        return jsonify({'error': 'Query parameter required'}), 400
    
    try:
        results = finnhub_service.search_symbol(query)
        return jsonify({'results': results})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@stocks_bp.route('/quote/<symbol>', methods=['GET'])
@jwt_required()
def get_quote(symbol):
    try:
        quote = finnhub_service.get_quote(symbol.upper())
        profile = finnhub_service.get_company_profile(symbol.upper())
        
        return jsonify({
            'quote': quote,
            'profile': profile
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500
