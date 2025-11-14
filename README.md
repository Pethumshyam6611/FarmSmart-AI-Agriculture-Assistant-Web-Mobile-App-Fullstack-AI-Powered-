# 🌾 FarmSmart - AI Agriculture Assistant

**A comprehensive, cross-platform agriculture management system powered by AI**

FarmSmart is an intelligent agriculture assistant designed to empower farmers with real-time insights, AI-driven crop analysis, and data-based decision-making tools. Built with modern technologies and best practices, it provides a complete digital solution for managing crops, expenses, weather monitoring, and market intelligence.

---

## ✨ Features

### 🤖 AI-Powered Features (Gemini Integration)
- **Crop Disease Detection** - Upload crop images for instant AI diagnosis
- **Treatment Recommendations** - Get step-by-step treatment plans and pesticide suggestions
- **Fertilizer Advisor** - AI-generated fertilizer recommendations based on soil and crop type
- **Irrigation Planner** - Smart irrigation schedules based on weather and crop needs
- **Market Price Prediction** - AI-powered price trend analysis and selling recommendations
- **Crop Calendar Generator** - Automated planting, fertilizing, and harvest schedules

### 🌾 Core Features
- **Farmer Profile Management** - Complete farmer registration with field details
- **Field & Crop Tracking** - Manage multiple fields and crops with real-time status
- **Weather Monitoring** - 7-day forecasts, severe weather alerts, and climate analysis
- **Market Dashboard** - Real-time crop prices across multiple markets
- **Expense Manager** - Track farming expenses with category-wise breakdown
- **Government Schemes** - Browse and apply for agricultural subsidies
- **Notifications** - Push notifications for weather, disease alerts, and market changes
- **Offline Support** (Mobile) - Access critical features without internet

---

## 🛠 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Prisma** - Modern ORM for MySQL
- **MySQL** - Relational database
- **Gemini AI** - Google's Generative AI
- **JWT** - Authentication & authorization
- **Bcrypt** - Password hashing
- **Winston** - Logging

### Frontend (Web)
- **React 18** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Zustand** - State management
- **React Query** - Data fetching
- **React Router** - Navigation
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

### Mobile App
- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **NativeWind** - Tailwind for React Native
- **React Navigation** - Navigation
- **AsyncStorage** - Local storage
- **Expo Camera** - Camera access
- **Expo Location** - Geolocation

---

## 📁 Project Structure

```
FarmSmart/
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── config/      # Database, logger, Gemini config
│   │   ├── controllers/ # Request handlers
│   │   ├── middleware/  # Auth, error handling
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic (AI, weather)
│   │   ├── types/       # TypeScript types
│   │   ├── utils/       # Helper functions
│   │   ├── app.ts       # Express app setup
│   │   └── server.ts    # Server entry point
│   ├── prisma/          # Database schema
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/            # React + Vite Web App
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom hooks (useAuth)
│   │   ├── services/    # API services
│   │   ├── styles/      # CSS files
│   │   ├── types/       # TypeScript types
│   │   ├── App.tsx      # Main app component
│   │   └── main.tsx     # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── index.html
│
├── mobile/              # React Native + Expo App
│   ├── src/
│   │   ├── screens/     # Mobile screens
│   │   ├── components/  # Reusable components
│   │   ├── navigation/  # Navigation config
│   │   ├── services/    # API services
│   │   └── types/       # TypeScript types
│   ├── App.tsx          # Main app component
│   ├── app.json         # Expo configuration
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 18.x
- **MySQL** >= 8.x
- **npm** or **yarn**
- **Expo CLI** (for mobile app)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd FarmSmart-AI-Agriculture-Assistant-Web-Mobile-App-Fullstack-AI-Powered-
```

---

## 🔧 Backend Setup

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables
Create a `.env` file in the `backend` directory:
```env
DATABASE_URL="mysql://username:password@localhost:3306/farmsmart"
PORT=5000
NODE_ENV=development

JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d

GEMINI_API_KEY=your_gemini_api_key_here
WEATHER_API_KEY=your_openweathermap_api_key_here

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_email_password

CORS_ORIGIN=http://localhost:5173,http://localhost:19006
```

### Step 3: Setup Database
```bash
# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio to view database
npx prisma studio
```

### Step 4: Start Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Production build
npm run build
npm start
```

**Backend runs at:** `http://localhost:5000`

---

## 🌐 Frontend Web App Setup

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables
Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start Development Server
```bash
npm run dev
```

**Frontend runs at:** `http://localhost:5173`

### Build for Production
```bash
npm run build
npm run preview
```

---

## 📱 Mobile App Setup

### Step 1: Install Dependencies
```bash
cd mobile
npm install
```

### Step 2: Start Expo Development Server
```bash
# Start Expo
npm start

# For Android
npm run android

# For iOS
npm run ios
```

### Step 3: Run on Device
- Install **Expo Go** app on your phone
- Scan the QR code from the terminal

---

## 📚 API Documentation

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "farmer@example.com",
  "password": "securepassword",
  "fullName": "John Farmer",
  "phoneNumber": "9876543210",
  "address": "Village Road",
  "district": "Example District",
  "state": "Example State",
  "pincode": "123456"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "farmer@example.com",
  "password": "securepassword"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

### Crop Endpoints

#### Get All Crops
```http
GET /api/crops
Authorization: Bearer <token>
```

#### Create Crop
```http
POST /api/crops
Authorization: Bearer <token>
Content-Type: application/json

{
  "fieldId": "field-uuid",
  "cropName": "Wheat",
  "variety": "HD-2967",
  "plantingDate": "2024-01-15",
  "estimatedYield": 25.5
}
```

#### Disease Scan
```http
POST /api/crops/:cropId/disease-scan
Authorization: Bearer <token>
Content-Type: application/json

{
  "imageBase64": "base64_encoded_image_data"
}
```

### Weather Endpoints

#### Get Weather
```http
GET /api/weather?latitude=28.7041&longitude=77.1025
Authorization: Bearer <token>
```

#### Get Weather Alerts
```http
GET /api/weather/alerts
Authorization: Bearer <token>
```

### Market Endpoints

#### Get Market Prices
```http
GET /api/market/prices?cropName=Wheat&state=Punjab
Authorization: Bearer <token>
```

#### Predict Price
```http
POST /api/market/predict
Authorization: Bearer <token>
Content-Type: application/json

{
  "cropName": "Wheat",
  "market": "Ludhiana Mandi",
  "state": "Punjab",
  "district": "Ludhiana"
}
```

### Expense Endpoints

#### Get All Expenses
```http
GET /api/expenses
Authorization: Bearer <token>
```

#### Create Expense
```http
POST /api/expenses
Authorization: Bearer <token>
Content-Type: application/json

{
  "category": "FERTILIZER",
  "description": "Urea fertilizer",
  "amount": 2500,
  "date": "2024-01-20"
}
```

---

## 🎨 Design System

### Color Palette (Google Jules Style)
- **Primary Green**: `#4caf50` - Main brand color
- **Secondary Orange**: `#ff9800` - Accent color
- **Earth Brown**: `#795548` - Supporting color
- **Gray Scale**: `#f5f5f5` to `#333333`

### Typography
- **Font Family**: Roboto
- **Heading**: Bold (700)
- **Body**: Regular (400)
- **Small Text**: Light (300)

### Components
- **Cards**: Rounded corners (12px), soft shadows
- **Buttons**: Primary, secondary, outline variants
- **Input Fields**: Clean borders, focus states
- **Badges**: Status indicators with color coding

---

## 🔑 Key Features Implementation

### 1. AI Crop Disease Detection
- Upload crop/leaf image
- Gemini Vision AI analyzes the image
- Returns disease name, severity, symptoms
- Provides treatment steps and pesticide recommendations

### 2. Weather Monitoring
- OpenWeatherMap API integration
- 7-day forecast
- Severe weather detection (heatwave, frost, storm)
- Automatic alerts to farmers

### 3. Market Intelligence
- Real-time price tracking
- Historical price trends
- AI-powered price prediction
- Best selling period recommendations

### 4. Expense Management
- Category-wise expense tracking
- Monthly/yearly summaries
- Profit/loss calculations
- Receipt uploads

---

## 🔐 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt with salt rounds
- **Role-Based Access Control** - Farmer, Agronomist, Admin roles
- **Rate Limiting** - Prevent API abuse
- **CORS Protection** - Whitelist allowed origins
- **Helmet.js** - Security headers
- **Input Validation** - Express Validator
- **SQL Injection Protection** - Prisma ORM parameterized queries

---

## 📊 Database Schema

### Key Models
- **User** - Authentication and user data
- **FarmerProfile** - Farmer details and location
- **Field** - Farm field information
- **Crop** - Crop planting and tracking
- **DiseaseScan** - AI disease detection results
- **WeatherAlert** - Weather warnings
- **MarketPrice** - Crop price data
- **MarketPrediction** - AI price predictions
- **Expense** - Farming expenses
- **Subsidy** - Government scheme applications
- **CropCalendar** - Farming activity schedule
- **Notification** - User notifications

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## 🚢 Deployment

### Backend Deployment (Railway/Heroku)
1. Set environment variables on platform
2. Configure MySQL database
3. Run Prisma migrations
4. Deploy Node.js app

### Frontend Deployment (Vercel/Netlify)
1. Build the app: `npm run build`
2. Deploy `dist` folder
3. Configure environment variables

### Mobile App Deployment
```bash
cd mobile
expo build:android
expo build:ios
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

**FarmSmart Team**
- Built with ❤️ for farmers worldwide

---

## 🙏 Acknowledgments

- **Google Gemini AI** - For powerful AI capabilities
- **OpenWeatherMap** - For weather data
- **Prisma** - For excellent ORM
- **React & React Native** - For amazing frameworks
- **Tailwind CSS** - For beautiful styling

---

## 📞 Support

For support, email support@farmsmart.com or join our community forum.

---

## 🗺 Roadmap

### Phase 1 ✅ (Completed)
- Backend API with all core features
- Frontend web application
- Mobile app (React Native + Expo)
- AI integration (Gemini)
- Weather monitoring
- Market price tracking

### Phase 2 (Coming Soon)
- Real-time chat support
- Video tutorials for farmers
- Multi-language support
- Advanced analytics dashboard
- Community forum
- Integration with agriculture equipment IoT sensors

### Phase 3 (Future)
- Machine learning crop yield prediction
- Drone integration for field monitoring
- Blockchain-based supply chain
- Farmer-to-buyer marketplace
- Credit scoring system for loans

---

## 📸 Screenshots

_Add screenshots of your application here_

---

## 🌟 Star History

If you find this project helpful, please give it a ⭐!

---

**Made with 🌾 for the future of agriculture**
