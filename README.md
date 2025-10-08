# Stock Tracker

A comprehensive stock tracking web application that enables users to monitor US stocks, manage watchlists, and receive price alerts through email notifications.

![Dark Mode UI](https://img.shields.io/badge/Theme-Dark%20Mode-1e2023?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=flat-square&logo=flask)

## ✨ Features

- 🔐 **Google OAuth2 Authentication** - Secure login with JWT-based API access
- 🔍 **Auto-Search** - Type 2+ characters and get instant stock results (no search button needed)
- 📊 **Real-Time Stock Data** - Live stock prices powered by Finnhub API
- ⭐ **Watchlist Management** - Track your favorite stocks in one place
- 🔔 **Price Alerts** - Set target prices and receive email notifications
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern Dark Mode UI** - Beautiful interface with blue accents

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Tailwind CSS v4** - Styling with custom dark theme
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **Flask** - Python web framework
- **Flask-JWT-Extended** - JWT authentication
- **Flask-SQLAlchemy** - Database ORM
- **APScheduler** - Background job scheduling
- **Finnhub Python SDK** - Stock market data

### Database & Storage
- **PostgreSQL** - Production database
- **SQLite** - Development database

### Authentication & Services
- **Google OAuth2** - User authentication
- **SMTP** - Email notifications for price alerts

## 🎨 Design System

The application features a modern dark mode design:

- **Primary Color**: Light Blue `hsl(210, 70%, 70%)`
- **Accent Color**: Sky Blue `hsl(200, 60%, 65%)`
- **Background**: Deep Charcoal `hsl(210, 11%, 12%)`
- **Card Background**: Darker Slate `hsl(210, 10%, 16%)`
- **Typography**: Inter (body), IBM Plex Mono (data/numbers), Source Serif Pro (headings)

## 📋 Prerequisites

- **Python 3.10+**
- **Node.js 18+**
- **PostgreSQL** (for production) or SQLite (for development)
- **Google OAuth2 Credentials** ([Get them here](https://console.cloud.google.com/))
- **Finnhub API Key** ([Get it here](https://finnhub.io/))
- **SMTP Email Account** (Gmail, SendGrid, etc.)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd stock-tracker
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# API Keys
FINNHUB_API_KEY=your_finnhub_api_key

# Google OAuth
GOOGLE_OAUTH_CLIENT_ID=your_google_client_id
GOOGLE_OAUTH_CLIENT_SECRET=your_google_client_secret

# JWT Secret
JWT_SECRET_KEY=your_jwt_secret_key

# Email Configuration
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM_EMAIL=your_email@gmail.com

# Database (optional - defaults to SQLite)
DATABASE_URL=postgresql://user:password@localhost/stocktracker
```

### 3. Install Dependencies

#### Backend Dependencies
```bash
pip install -r requirements.txt
```

Or install individually:
```bash
pip install flask flask-cors flask-sqlalchemy flask-jwt-extended \
    finnhub-python apscheduler python-dotenv requests \
    google-auth google-auth-oauthlib
```

#### Frontend Dependencies
```bash
cd client
npm install
```

### 4. Run the Application

#### Start Backend (Terminal 1)
```bash
python backend/app.py
```
The backend will run on `http://localhost:3000`

#### Start Frontend (Terminal 2)
```bash
cd client
npm run dev
```
The frontend will run on `http://localhost:5000`

### 5. Access the Application

Open your browser and navigate to:
```
http://localhost:5000
```

## 📁 Project Structure

```
├── backend/              # Flask backend
│   ├── routes/          # API endpoints
│   │   ├── auth.py      # Authentication routes
│   │   ├── stocks.py    # Stock search routes
│   │   ├── watchlist.py # Watchlist management
│   │   └── alerts.py    # Price alerts
│   ├── models.py        # Database models
│   ├── scheduler.py     # Background job scheduler
│   └── app.py          # Flask application entry point
│
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   │   ├── Header.jsx
│   │   │   ├── StockSearch.jsx
│   │   │   ├── WatchlistCard.jsx
│   │   │   ├── CreateAlertForm.jsx
│   │   │   └── StockSymbolInput.jsx
│   │   ├── pages/       # Page components
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── context/     # React context
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/       # Custom hooks
│   │   │   └── useStockSearch.js
│   │   ├── services/    # API client
│   │   │   └── api.js
│   │   └── styles/      # CSS files
│   │       └── index.css
│   └── vite.config.js   # Vite configuration
│
├── .env                 # Environment variables
└── start.sh            # Startup script
```

## 🔑 Key Features Explained

### Auto-Search Functionality
- Type 2 or more characters to trigger automatic search
- Results appear instantly without clicking a search button
- Auto-uppercase conversion for stock symbols
- 500ms debouncing for optimal performance

### Smart Alert Creation
- Click "Set Alert" on any watchlist stock to pre-fill the alert form
- Auto-complete input shows watchlist stocks on focus
- Search functionality integrated for finding new stocks
- Email notifications when price targets are hit

### Responsive Design
- Desktop: Full layout with avatar, email, and logout button
- Tablet/Mobile: Compact layout with hidden email to prevent overlap
- Touch-friendly buttons and inputs
- Optimized for all screen sizes

## 🔐 Authentication Flow

1. User clicks "Sign in with Google"
2. Redirected to Google OAuth consent screen
3. After authorization, receives JWT token
4. Token stored in localStorage for authenticated API requests
5. Profile picture and email displayed in header

## 📧 Email Alerts

The application checks stock prices every 5 minutes using APScheduler:

- Compares current price with user-defined target prices
- Sends email notifications when alerts are triggered
- Automatically marks triggered alerts as sent
- Supports both "above" and "below" price conditions

## 🐛 Troubleshooting

### Frontend not loading?
- Ensure Vite dev server allows all hosts (already configured)
- Check that port 5000 is not in use
- Clear browser cache and hard refresh

### Backend errors?
- Verify all environment variables are set
- Check Python version (3.10+ required)
- Ensure database is accessible

### Google OAuth not working?
- Verify redirect URI in Google Console matches your app URL
- Check client ID and secret are correctly set
- Ensure credentials are for a Web application

### Email alerts not sending?
- Verify SMTP credentials
- For Gmail, use an App Password (not your regular password)
- Check spam folder for test emails

## 📝 API Endpoints

### Authentication
- `POST /auth/google` - Initiate Google OAuth
- `POST /auth/google/callback` - OAuth callback
- `GET /auth/user` - Get current user (requires JWT)

### Stocks
- `GET /stocks/search?query=AAPL` - Search stocks

### Watchlist
- `GET /watchlist` - Get user's watchlist
- `POST /watchlist` - Add stock to watchlist
- `DELETE /watchlist/<id>` - Remove from watchlist

### Alerts
- `GET /alerts` - Get user's alerts
- `POST /alerts` - Create new alert
- `DELETE /alerts/<id>` - Delete alert

## 🚢 Deployment

### Production Checklist

1. Set `DATABASE_URL` to PostgreSQL connection string
2. Update Google OAuth redirect URIs with production domain
3. Use strong `JWT_SECRET_KEY`
4. Configure production SMTP settings
5. Build frontend: `npm run build`
6. Serve built files with a production server (nginx, Apache, etc.)

### Environment Variables for Production

Ensure all secrets are properly configured in your production environment.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Finnhub](https://finnhub.io/) - Stock market data API
- [Google OAuth](https://developers.google.com/identity) - Authentication
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [React](https://react.dev/) - UI library
- [Flask](https://flask.palletsprojects.com/) - Backend framework

## 📞 Support

For issues and questions, please open an issue on GitHub or contact the maintainers.

---

Built with ❤️ using React and Flask
