from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from backend.models import db, Watchlist
from backend.services.finnhub_service import finnhub_service

watchlist_bp = Blueprint('watchlist', __name__)

@watchlist_bp.route('', methods=['GET'])
@jwt_required()
def get_watchlist():
    try:
        user_id = get_jwt_identity()
        print(f"Watchlist request from user_id: {user_id}")
        watchlist_items = Watchlist.query.filter_by(user_id=user_id).all()
    except Exception as e:
        print(f"Error in get_watchlist: {str(e)}")
        raise
    
    items_with_quotes = []
    for item in watchlist_items:
        try:
            quote = finnhub_service.get_quote(item.symbol)
            items_with_quotes.append({
                'id': item.id,
                'symbol': item.symbol,
                'company_name': item.company_name,
                'added_at': item.added_at.isoformat(),
                'quote': quote
            })
        except:
            items_with_quotes.append({
                'id': item.id,
                'symbol': item.symbol,
                'company_name': item.company_name,
                'added_at': item.added_at.isoformat(),
                'quote': None
            })
    
    return jsonify({'watchlist': items_with_quotes})

@watchlist_bp.route('', methods=['POST'])
@jwt_required()
def add_to_watchlist():
    user_id = get_jwt_identity()
    data = request.json
    
    symbol = data.get('symbol', '').upper()
    company_name = data.get('company_name', '')
    
    if not symbol:
        return jsonify({'error': 'Symbol required'}), 400
    
    existing = Watchlist.query.filter_by(user_id=user_id, symbol=symbol).first()
    if existing:
        return jsonify({'error': 'Stock already in watchlist'}), 400
    
    watchlist_item = Watchlist(
        user_id=user_id,
        symbol=symbol,
        company_name=company_name
    )
    
    db.session.add(watchlist_item)
    db.session.commit()
    
    return jsonify({
        'id': watchlist_item.id,
        'symbol': watchlist_item.symbol,
        'company_name': watchlist_item.company_name
    }), 201

@watchlist_bp.route('/<int:item_id>', methods=['DELETE'])
@jwt_required()
def remove_from_watchlist(item_id):
    user_id = get_jwt_identity()
    
    item = Watchlist.query.filter_by(id=item_id, user_id=user_id).first()
    if not item:
        return jsonify({'error': 'Item not found'}), 404
    
    db.session.delete(item)
    db.session.commit()
    
    return jsonify({'message': 'Removed from watchlist'})
