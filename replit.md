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

## Technical Implementation
- **Authentication**: Custom Google OAuth2 implementation with JWT tokens
- **Database**: SQLite (development), supports PostgreSQL via DATABASE_URL
- **Scheduler**: APScheduler runs price checks every 5 minutes
- **Frontend Dev Server**: Vite on port 5000 with proxy to backend
- **Backend API**: Flask on port 3000
- **Styling**: Tailwind CSS v4 with custom theme using @theme directive

## Environment Variables Required
- `FINNHUB_API_KEY`: Stock data API key
- `GOOGLE_OAUTH_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_OAUTH_CLIENT_SECRET`: Google OAuth client secret
- `JWT_SECRET_KEY`: Secret for JWT token generation
- `SMTP_SERVER`: Email server (default: smtp.gmail.com)
- `SMTP_PORT`: Email server port (default: 587)
- `SMTP_USERNAME`: Email username
- `SMTP_PASSWORD`: Email password
- `SMTP_FROM_EMAIL`: Sender email address

## Recent Changes
- 2025-10-03: Initial project setup with Python and Node.js dependencies
- 2025-10-03: Implemented complete backend with Flask, JWT auth, and API endpoints
- 2025-10-03: Created React frontend with custom Tailwind CSS v4 styling
- 2025-10-03: Integrated Google OAuth2, Finnhub API, and email notifications
- 2025-10-03: Fixed JWT authentication (user ID must be string in token, convert to int when retrieving)
- 2025-10-03: Implemented real-time watchlist updates using callback pattern from Dashboard to StockSearch
- 2025-10-03: Application fully functional with working authentication and real-time data updates
