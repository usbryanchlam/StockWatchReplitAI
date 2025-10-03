# Stock Tracking Application

## Overview
A comprehensive stock tracking web application with React frontend and Flask backend that enables users to monitor US stocks, manage watchlists, and receive price alerts through email notifications.

## Architecture
- **Frontend**: React SPA with Tailwind CSS
- **Backend**: Flask REST API with JWT authentication
- **Authentication**: Google OAuth2
- **Stock Data**: Finnhub API
- **Email**: SendGrid/Resend for price alerts
- **Database**: PostgreSQL (development)

## Key Features
1. Google OAuth2 authentication with secure JWT-based API access
2. Stock search and watchlist management with real-time price data
3. Price alert system with email notifications
4. Responsive dashboard with key stock metrics

## Design System
- **Primary Color**: hsl(165.65, 26.44%, 65.88%) - Sage Green
- **Secondary Color**: hsl(0, 0%, 8.24%) - Charcoal
- **Background**: hsl(70.91, 21.57%, 90%) - Warm White
- **Accent**: hsl(292.13, 48.03%, 75.1%) - Lavender
- **Success**: hsl(147.1429, 78.5047%, 41.9608%) - Green
- **Warning**: hsl(341.4894, 75.2000%, 50.9804%) - Coral
- **Typography**: Inter (body), IBM Plex Mono (data/numbers), Source Serif Pro (headings)
- **Border Radius**: 0.875rem
- **Spacing**: 0.25rem increments

## Project Structure
```
├── backend/           # Flask API
│   ├── routes/       # API endpoints
│   ├── models/       # Database models
│   ├── services/     # Business logic
│   └── utils/        # Helper functions
├── client/           # React frontend
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── services/    # API client
│       ├── hooks/       # Custom React hooks
│       └── styles/      # CSS files
```

## Email Integration Notes
- User dismissed SendGrid integration
- Will implement email notifications using SMTP or alternative email API
- Credentials will be stored as secrets

## Recent Changes
- 2025-10-03: Initial project setup with Python and Node.js dependencies
- 2025-10-03: Google OAuth2 blueprint viewed, will adapt for JWT authentication
