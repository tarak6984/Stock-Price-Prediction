# Signalist Stock Tracker App

A powerful AI-driven stock market tracking application built with Next.js, featuring real-time data, intelligent alerts, and comprehensive analytics.

## ✨ Features

- 📈 **Real-Time Stock Tracking** - Live stock prices and market data
- 🔔 **Smart Alerts System** - Personalized notifications for price changes
- 👁️ **Watchlist Management** - Track your favorite stocks
- 🤖 **AI-Powered Insights** - Automated market analysis and summaries
- 📊 **Interactive Charts** - Candlestick and line charts with historical data
- 🏢 **Company Analytics** - Financial metrics, news, and analyst ratings
- 📱 **Responsive Design** - Works seamlessly across all devices
- ⚡ **Event-Driven Workflows** - Automated background processes

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **UI Components**: Shadcn/ui + TailwindCSS
- **Authentication**: Better Auth
- **Database**: MongoDB
- **API Integration**: Finnhub (Financial data)
- **Background Jobs**: Inngest
- **AI Integration**: Google Gemini
- **Email Service**: Nodemailer

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB database
- API keys (see Environment Variables section)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/tarak6984/signalist_stock-tracker-app.git
cd signalist_stock-tracker-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env` file in the root directory:

```env
NODE_ENV='development'
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# FINNHUB API
NEXT_PUBLIC_FINNHUB_API_KEY=your_finnhub_api_key
FINNHUB_BASE_URL=https://finnhub.io/api/v1

# MONGODB
MONGODB_URI=your_mongodb_connection_string

# BETTER AUTH
BETTER_AUTH_SECRET=your_secret_key
BETTER_AUTH_URL=http://localhost:3000

# GEMINI AI
GEMINI_API_KEY=your_gemini_api_key

# EMAIL SERVICE
NODEMAILER_EMAIL=your_email
NODEMAILER_PASSWORD=your_email_password
```

4. Run the development server:
```bash
npm run dev
```

5. Start Inngest workflows (in a separate terminal):
```bash
npx inngest-cli@latest dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📋 API Keys Setup

You'll need to obtain API keys from the following services:

- **Finnhub**: [Sign up here](https://finnhub.io) for stock market data
- **MongoDB**: [Get started here](https://www.mongodb.com/atlas) for database
- **Google Gemini**: [Get API key here](https://aistudio.google.com) for AI features
- **Inngest**: [Sign up here](https://www.inngest.com) for background jobs

## 🏗️ Project Structure

```
├── app/                    # Next.js app directory
├── components/             # React components
├── database/              # Database models and utilities
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
├── middleware/            # Next.js middleware
├── public/                # Static assets
├── scripts/               # Build and utility scripts
└── types/                 # TypeScript type definitions
```

## 🎯 Key Features Breakdown

### Stock Dashboard
- Real-time price tracking
- Interactive charts (line & candlestick)
- Historical data analysis
- Industry filtering

### Alert System
- Price threshold alerts
- Volume spike notifications
- Email notifications
- Customizable alert preferences

### AI-Powered Features
- Market sentiment analysis
- Daily digest emails
- Automated insights
- Earnings notifications

### User Management
- Secure authentication
- Personal watchlists
- Alert preferences
- Activity tracking

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Financial data provided by Finnhub
- UI components from Shadcn/ui
- AI capabilities powered by Google Gemini
- Background job processing by Inngest