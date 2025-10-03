from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from backend.models import db, Alert

alerts_bp = Blueprint('alerts', __name__)

@alerts_bp.route('', methods=['GET'])
@jwt_required()
def get_alerts():
    user_id = int(get_jwt_identity())
    alerts = Alert.query.filter_by(user_id=user_id, is_active=True).all()
    
    return jsonify({
        'alerts': [{
            'id': alert.id,
            'symbol': alert.symbol,
            'target_price': alert.target_price,
            'condition': alert.condition,
            'created_at': alert.created_at.isoformat()
        } for alert in alerts]
    })

@alerts_bp.route('', methods=['POST'])
@jwt_required()
def create_alert():
    user_id = int(get_jwt_identity())
    data = request.json
    
    symbol = data.get('symbol', '').upper()
    target_price = data.get('target_price')
    condition = data.get('condition', 'above')
    
    if not symbol or not target_price:
        return jsonify({'error': 'Symbol and target price required'}), 400
    
    if condition not in ['above', 'below']:
        return jsonify({'error': 'Invalid condition'}), 400
    
    try:
        target_price = float(target_price)
    except ValueError:
        return jsonify({'error': 'Invalid target price'}), 400
    
    alert = Alert(
        user_id=user_id,
        symbol=symbol,
        target_price=target_price,
        condition=condition
    )
    
    db.session.add(alert)
    db.session.commit()
    
    return jsonify({
        'id': alert.id,
        'symbol': alert.symbol,
        'target_price': alert.target_price,
        'condition': alert.condition
    }), 201

@alerts_bp.route('/<int:alert_id>', methods=['DELETE'])
@jwt_required()
def delete_alert(alert_id):
    user_id = int(get_jwt_identity())
    
    alert = Alert.query.filter_by(id=alert_id, user_id=user_id).first()
    if not alert:
        return jsonify({'error': 'Alert not found'}), 404
    
    db.session.delete(alert)
    db.session.commit()
    
    return jsonify({'message': 'Alert deleted'})
