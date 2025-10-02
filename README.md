# Smart Waste Segregation Portal

A full-stack web application for Urban Local Bodies to monitor society-level waste segregation with real-time alerts, AI insights, and multilingual support.

## Features

- **Multi-role Authentication**: ULB Admin, Society Admin, Driver roles with JWT authentication
- **Real-time Monitoring**: Socket.IO for live non-compliant event alerts
- **AI Insights**: Mock AI analysis with Chart.js visualizations
- **Audio Bot**: Web Speech API for multilingual TTS (English/Hindi/Punjabi)
- **Payment Integration**: Razorpay demo for penalty payments
- **Demo Mode**: One-click demo visit generation
- **Multilingual**: English, Hindi (Devanagari), Punjabi (Gurmukhi)

## Tech Stack

### Frontend
- React 18 + TypeScript + Vite
- TailwindCSS for styling
- React Router for navigation
- Socket.IO client for real-time updates
- Chart.js for data visualization
- Web Speech API for audio features

### Backend
- Node.js + Express
- Socket.IO for real-time communication
- Sequelize ORM with MySQL
- JWT authentication with bcrypt
- Razorpay integration for payments

## Environment Variables

Create `.env` files in both frontend and backend:

### Backend (.env)
```env
# Database
DATABASE_URL=mysql://username:password@localhost:3306/smart_waste

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Razorpay (TODO: Add your keys)
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

# OpenAI (TODO: Add your key)
OPENAI_KEY=sk-your-openai-api-key

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Server
PORT=3000
```

### Frontend (.env)
```env
# API Configuration
VITE_API_URL=http://localhost:3000

# Mock Mode (set to 'true' to run without backend)
VITE_USE_MOCK=false

# Razorpay (TODO: Add your key)
VITE_RAZORPAY_KEY_ID=rzp_test_your_key_id
```

## Quick Start

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run seed  # Populate database with demo data
npm start     # Start server on port 3000
```

### 2. Frontend Setup
```bash
npm install
cp .env.example .env
# Edit .env if needed
npm run dev   # Start development server on port 5173
```

### 3. Database Setup
Ensure MySQL is running and create database:
```sql
CREATE DATABASE smart_waste;
```

The seed script will create all tables and populate with demo data (30 societies, 10 vehicles, 100 events).

## Demo Usage

1. **Login**: Use any email/password (demo mode) or register new user
2. **Run Demo**: Click "Run Demo Visit" on society profile to generate sample events
3. **Real-time Alerts**: Non-compliant events trigger Socket.IO notifications
4. **AI Insights**: Click "Generate Insights" for mock AI analysis
5. **Audio Bot**: Use "Speak" button to hear insights in selected language
6. **Payments**: Test Razorpay integration with demo keys

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Societies
- `GET /societies` - Get all societies
- `GET /societies/:id/profile` - Get society profile

### Visits & Events
- `POST /visits/start` - Start visit (requires machine token)
- `POST /visits/event` - Record event
- `POST /visits/end` - End visit

### Demo & AI
- `POST /demo/run` - Run demo visit
- `POST /ai/insights` - Get AI insights (mock)
- `POST /ai/assistant` - Chat with AI assistant (mock)

### Payments
- `POST /payments/create` - Create Razorpay order
- `POST /payments/verify` - Verify payment

## Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Render/Railway)
1. Set environment variables in hosting platform
2. Ensure DATABASE_URL points to production MySQL
3. Add production FRONTEND_URL for CORS

## TODO: Production Setup

1. **Add Razorpay Keys**: Replace demo keys with real Razorpay test/live keys
2. **Add OpenAI Key**: Replace mock AI responses with real OpenAI API
3. **Database**: Use production MySQL instance
4. **Security**: Update JWT_SECRET, enable HTTPS
5. **Video**: Replace `/intro.mp4` with actual waste segregation guide video

## Mock Mode

Set `VITE_USE_MOCK=true` to run frontend without backend. All API calls return mock data.

## Socket.IO Events

- `event:non_compliant` - Emitted when non-compliant waste is detected
- `join_room` - Join specific room for targeted notifications

## Waste Classification Logic

Events are classified as non-compliant if:
- Moisture > 70%
- Metal detected = true
- TVOC > 1000 ppm

## License

MIT License - see LICENSE file for details.

## Support

For issues and questions, contact: support@smartwaste.com