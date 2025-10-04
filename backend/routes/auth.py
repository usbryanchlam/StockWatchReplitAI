import json
import os
import requests
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from oauthlib.oauth2 import WebApplicationClient
from backend.models import db, User

auth_bp = Blueprint('auth', __name__)

GOOGLE_DISCOVERY_URL = "https://accounts.google.com/.well-known/openid-configuration"

def get_google_provider_cfg():
    return requests.get(GOOGLE_DISCOVERY_URL).json()

@auth_bp.route('/google-auth-url', methods=['GET'])
def get_google_auth_url():
    try:
        client_id = os.environ.get('GOOGLE_OAUTH_CLIENT_ID')
        if not client_id:
            return jsonify({'error': 'Google OAuth not configured'}), 500
        
        redirect_uri = request.args.get('redirect_uri', 'http://localhost:5000/auth/callback')
        
        client = WebApplicationClient(client_id)
        google_provider_cfg = get_google_provider_cfg()
        authorization_endpoint = google_provider_cfg["authorization_endpoint"]
        
        request_uri = client.prepare_request_uri(
            authorization_endpoint,
            redirect_uri=redirect_uri,
            scope=["openid", "email", "profile"],
        )
        
        return jsonify({'auth_url': request_uri})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/google-callback', methods=['POST'])
def google_callback():
    try:
        data = request.json
        code = data.get('code')
        redirect_uri = data.get('redirect_uri')
        
        if not code:
            return jsonify({'error': 'Authorization code missing'}), 400
        
        client_id = os.environ.get('GOOGLE_OAUTH_CLIENT_ID')
        client_secret = os.environ.get('GOOGLE_OAUTH_CLIENT_SECRET')
        
        if not client_id or not client_secret:
            return jsonify({'error': 'Google OAuth not configured'}), 500
        
        client = WebApplicationClient(client_id)
        google_provider_cfg = get_google_provider_cfg()
        token_endpoint = google_provider_cfg["token_endpoint"]
        
        token_url, headers, body = client.prepare_token_request(
            token_endpoint,
            authorization_response=f"{redirect_uri}?code={code}",
            redirect_url=redirect_uri,
            code=code
        )
        
        token_response = requests.post(
            token_url,
            headers=headers,
            data=body,
            auth=(client_id, client_secret),
        )
        
        client.parse_request_body_response(json.dumps(token_response.json()))
        
        userinfo_endpoint = google_provider_cfg["userinfo_endpoint"]
        uri, headers, body = client.add_token(userinfo_endpoint)
        userinfo_response = requests.get(uri, headers=headers, data=body)
        
        userinfo = userinfo_response.json()
        
        if not userinfo.get("email_verified"):
            return jsonify({'error': 'Email not verified by Google'}), 400
        
        email = userinfo["email"]
        name = userinfo.get("name", "")
        google_id = userinfo["sub"]
        profile_picture = userinfo.get("picture", "")
        
        user = User.query.filter_by(email=email).first()
        if not user:
            user = User(email=email, name=name, google_id=google_id, profile_picture=profile_picture)
            db.session.add(user)
            db.session.commit()
        else:
            user.profile_picture = profile_picture
            db.session.commit()
        
        access_token = create_access_token(identity=str(user.id))
        
        return jsonify({
            'access_token': access_token,
            'user': {
                'id': user.id,
                'email': user.email,
                'name': user.name,
                'profile_picture': user.profile_picture
            }
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({
        'id': user.id,
        'email': user.email,
        'name': user.name,
        'profile_picture': user.profile_picture
    })
