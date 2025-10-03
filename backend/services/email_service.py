import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import current_app

class EmailService:
    @staticmethod
    def send_alert_email(to_email, symbol, current_price, target_price, condition):
        try:
            smtp_server = current_app.config['SMTP_SERVER']
            smtp_port = current_app.config['SMTP_PORT']
            smtp_username = current_app.config['SMTP_USERNAME']
            smtp_password = current_app.config['SMTP_PASSWORD']
            from_email = current_app.config['SMTP_FROM_EMAIL']
            
            if not all([smtp_server, smtp_username, smtp_password, from_email]):
                print("Email configuration incomplete. Skipping email notification.")
                return False
            
            msg = MIMEMultipart('alternative')
            msg['Subject'] = f'Price Alert: {symbol} has reached your target price'
            msg['From'] = from_email
            msg['To'] = to_email
            
            condition_text = "above" if condition == "above" else "below"
            
            text_content = f"""
Stock Price Alert

{symbol} is now {condition_text} your target price!

Current Price: ${current_price:.2f}
Target Price: ${target_price:.2f}

This is an automated alert from your Stock Tracker.
"""
            
            html_content = f"""
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: hsl(165.65, 26.44%, 65.88%);">Stock Price Alert</h2>
        <p><strong>{symbol}</strong> is now {condition_text} your target price!</p>
        <div style="background: #f4f4f4; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Current Price:</strong> ${current_price:.2f}</p>
            <p style="margin: 5px 0;"><strong>Target Price:</strong> ${target_price:.2f}</p>
        </div>
        <p style="color: #666; font-size: 12px;">This is an automated alert from your Stock Tracker.</p>
    </div>
</body>
</html>
"""
            
            part1 = MIMEText(text_content, 'plain')
            part2 = MIMEText(html_content, 'html')
            msg.attach(part1)
            msg.attach(part2)
            
            with smtplib.SMTP(smtp_server, smtp_port) as server:
                server.starttls()
                server.login(smtp_username, smtp_password)
                server.send_message(msg)
            
            return True
        except Exception as e:
            print(f"Error sending email: {str(e)}")
            return False
