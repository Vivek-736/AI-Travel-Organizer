<div align="center">

# 🌍 VagaBond

### *Your AI-Powered Travel Companion for Unforgettable Journeys*

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Convex](https://img.shields.io/badge/Convex-Database-orange?style=for-the-badge)](https://convex.dev/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge)](https://clerk.dev/)

</div>

---

## 🎯 Overview

**VagaBond** revolutionizes travel planning by combining the power of **Google Gemini AI** with an intuitive, modern interface. Say goodbye to hours of research and scattered notes—VagaBond creates personalized, comprehensive travel itineraries in seconds, complete with hotel recommendations, daily activities, budget estimates, and interactive maps.

Whether you're planning a solo adventure, romantic getaway, family vacation, or friends trip, VagaBond tailors every detail to your preferences, making trip planning not just easy, but enjoyable.

---

## ✨ Features

### 🤖 **AI-Powered Trip Planning**
- **Conversational Interface**: Chat naturally with AI to describe your dream trip
- **Smart Itinerary Generation**: Get detailed day-by-day plans with activities, timing, and locations
- **Personalized Recommendations**: Tailored suggestions based on budget, group size, and interests

### 🏨 **Comprehensive Hotel Selection**
- Curated hotel options with ratings, prices, and descriptions
- Visual previews with high-quality images
- Direct Google Maps integration for location viewing
- Multiple price ranges to match your budget

### 🗺️ **Interactive Daily Itineraries**
- Day-by-day breakdown with optimal activity scheduling
- Geo-coordinates for every location
- Ticket pricing and time estimates
- Best times to visit each attraction
- Beautiful visual cards with activity details

### 💾 **Trip Management**
- **Save Your Plans**: All trips automatically saved to your account
- **Trip History**: Access all your past and upcoming trips
- **Easy Editing**: Modify and update plans anytime
- **Trip Sharing**: Share your itineraries with travel companions

### 🎨 **Modern, Intuitive UI**
- Sleek chat interface with smooth animations
- Responsive design for desktop, tablet, and mobile
- Real-time typing indicators and loading states
- Beautiful gradient backgrounds and card designs
- Fixed bottom input for seamless conversations

### 🔐 **Secure & Reliable**
- **Clerk Authentication**: Enterprise-grade user security
- **Real-time Sync**: Convex database ensures instant data updates
- **Privacy First**: Your travel data is encrypted and secure

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Database** | Convex (Real-time) |
| **Authentication** | Clerk |
| **AI** | Google Gemini 2.0 Flash |
| **UI Components** | Shadcn/ui |
| **Icons** | Lucide React |
| **Fonts** | Jost, Instrument Serif |
| **Deployment** | Vercel |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- **Node.js** 18.0 or higher
- **npm** or **pnpm**
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vivek-736/AI-Travel-Organizer.git
   cd AI-Travel-Organizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   
   # Convex Database
   CONVEX_DEPLOYMENT=your_convex_deployment
   NEXT_PUBLIC_CONVEX_URL=your_convex_url
   
   # Google Gemini AI
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Set up Convex**
   ```bash
   npx convex dev
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📖 How It Works

### 1. **Start Your Journey**
   - Sign up or log in using Clerk authentication
   - Land on the beautiful homepage

### 2. **Describe Your Trip**
   - Enter your travel plans in natural language
   - Example: "Create a 7-day trip from New York to Tokyo"

### 3. **Answer AI Questions**
   - VagaBond asks intelligent questions about:
     - Starting location
     - Destination
     - Group size (Solo, Couple, Family, Friends)
     - Budget (Low, Medium, High)
     - Trip duration
     - Travel interests (Adventure, Culture, Food, etc.)

### 4. **Get Your Itinerary**
   - AI generates a comprehensive plan including:
     - 3 hotel recommendations with prices and ratings
     - Day-by-day activity schedule
     - Geo-coordinates and maps for each location
     - Ticket prices and time estimates
     - Best visiting times

### 5. **Save & Access Anytime**
   - Trip automatically saves to your account
   - Access from "My Trips" dashboard
   - View, edit, or share your itinerary

---

## 🎨 Key Features Deep Dive

### **Intelligent Chat Interface**
- Real-time AI responses powered by Gemini 2.0
- Generative UI components (Budget selector, Group size picker, Duration selector)
- Smooth animations and transitions
- Error handling with retry functionality

### **Trip View Page**
- Stunning hotel cards with:
  - High-quality images with fallbacks
  - Star ratings and pricing
  - Detailed descriptions
  - Google Maps integration
- Daily itinerary cards with:
  - Activity images and details
  - Time management suggestions
  - Location coordinates
  - Budget information

### **My Trips Dashboard**
- Grid view of all saved trips
- Trip statistics (count, destinations visited)
- Delete functionality
- Quick access to trip details

---

## 📂 Project Structure

```
ai-travel-organizer/
├── app/
│   ├── (auth)/              # Authentication routes
│   ├── api/                 # API routes (Gemini integration)
│   ├── create-trip/         # Trip planning chat interface
│   ├── my-trips/            # User trip history
│   ├── trip/[tripId]/       # Individual trip view
│   └── layout.tsx           # Root layout
├── components/
│   ├── ui/                  # Shadcn UI components
│   ├── ChatBox.tsx          # AI chat interface
│   ├── Globe3D.tsx          # 3D globe animation
│   ├── Header.tsx           # Navigation header
│   └── Hero.tsx             # Landing page hero
├── convex/
│   ├── schema.ts            # Database schema
│   └── trips.ts             # Trip CRUD operations
├── lib/
│   └── utils.ts             # Utility functions
└── public/                  # Static assets
```

---

## 🌟 Screenshots

> *Coming soon - Add your app screenshots here*

---

## 🔑 API Keys Setup

### **Clerk (Authentication)**
1. Go to [clerk.com](https://clerk.com)
2. Create a new application
3. Copy your publishable and secret keys

### **Convex (Database)**
1. Visit [convex.dev](https://convex.dev)
2. Create a new project
3. Run `npx convex dev` to get your deployment URL

### **Google Gemini (AI)**
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Add to your `.env.local`

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Vivek**
- GitHub: [@Vivek-736](https://github.com/Vivek-736)

---

## 🙏 Acknowledgments

- **Google Gemini** for powerful AI capabilities
- **Convex** for real-time database infrastructure
- **Clerk** for seamless authentication
- **Shadcn/ui** for beautiful UI components
- **Unsplash** for stunning travel imagery

---

<div align="center">

### ✈️ *Start Planning Your Next Adventure Today!*

**Made with ❤️ and AI**

[⭐ Star this repo](https://github.com/Vivek-736/AI-Travel-Organizer) if you find it helpful!

</div>
