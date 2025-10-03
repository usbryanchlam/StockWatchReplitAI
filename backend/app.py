import os
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from backend.config import Config
from backend.models import db
from backend.services.finnhub_service import finnhub_service
from backend.routes.auth import auth_bp
from backend.routes.stocks import stocks_bp
from backend.routes.watchlist import watchlist_bp
from backend.routes.alerts import alerts_bp
from backend.scheduler import start_scheduler

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    CORS(app, origins=['http://localhost:5000', 'https://*.replit.dev'], supports_credentials=True)
    
    db.init_app(app)
    jwt = JWTManager(app)
    
    @jwt.invalid_token_loader
    def invalid_token_callback(error):
        print(f"JWT Invalid Token Error: {error}")
        print(f"Error type: {type(error)}")
        return {'error': 'Invalid token', 'message': str(error)}, 422
    
    @jwt.unauthorized_loader
    def unauthorized_callback(error):
        return {'error': 'Missing Authorization Header', 'message': str(error)}, 401
    
    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return {'error': 'Token has expired'}, 401
    
    if app.config['FINNHUB_API_KEY']:
        finnhub_service.initialize(app.config['FINNHUB_API_KEY'])
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(stocks_bp, url_prefix='/api/stocks')
    app.register_blueprint(watchlist_bp, url_prefix='/api/watchlist')
    app.register_blueprint(alerts_bp, url_prefix='/api/alerts')
    
    with app.app_context():
        db.create_all()
    
    start_scheduler(app)
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=3000, debug=True)
