from apscheduler.schedulers.background import BackgroundScheduler
from datetime import datetime
from backend.models import db, Alert, User
from backend.services.finnhub_service import finnhub_service
from backend.services.email_service import EmailService

scheduler = BackgroundScheduler()

def check_price_alerts(app):
    with app.app_context():
        try:
            active_alerts = Alert.query.filter_by(is_active=True).all()
            
            for alert in active_alerts:
                try:
                    quote = finnhub_service.get_quote(alert.symbol)
                    current_price = quote.get('current_price')
                    
                    if current_price is None:
                        continue
                    
                    triggered = False
                    if alert.condition == 'above' and current_price >= alert.target_price:
                        triggered = True
                    elif alert.condition == 'below' and current_price <= alert.target_price:
                        triggered = True
                    
                    if triggered:
                        user = User.query.get(alert.user_id)
                        if user:
                            EmailService.send_alert_email(
                                user.email,
                                alert.symbol,
                                current_price,
                                alert.target_price,
                                alert.condition
                            )
                        
                        alert.is_active = False
                        alert.triggered_at = datetime.utcnow()
                        db.session.commit()
                
                except Exception as e:
                    print(f"Error checking alert {alert.id}: {str(e)}")
                    continue
        
        except Exception as e:
            print(f"Error in price alert check: {str(e)}")

def start_scheduler(app):
    scheduler.add_job(
        func=lambda: check_price_alerts(app),
        trigger="interval",
        minutes=5,
        id='check_price_alerts',
        name='Check price alerts every 5 minutes',
        replace_existing=True
    )
    scheduler.start()
