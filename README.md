# Linemate Frontend

Event Booking System — React frontend with AI-powered event discovery.

## 🔗 Links

| Resource | URL |
|---|---|
| **Deployed Frontend** | [https://frontend-six-delta-72.vercel.app](https://frontend-six-delta-72.vercel.app) |
| **Deployed Backend** | [https://backend-chi-ebon-95.vercel.app](https://backend-chi-ebon-95.vercel.app) |
| **Frontend GitHub Repo** | [github.com/r1cksync/Linemate-Frontend](https://github.com/r1cksync/Linemate-Frontend) |
| **Backend GitHub Repo** | [github.com/r1cksync/Linemate-Backend](https://github.com/r1cksync/Linemate-Backend) |

## Tech Stack

- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Notifications**: react-hot-toast
- **Deployment**: Vercel

## Project Setup

### Prerequisites

- Node.js 18+
- Backend API running (see [backend README](../backend/README.md))

### Installation

```bash
cd frontend
npm install
```

### Environment Variables

Create a `.env` file in the frontend root:

```env
VITE_API_URL=http://localhost:5000/api
VITE_AI_ENABLED=true
```

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |
| `VITE_AI_ENABLED` | Enable/disable AI features in the UI |

### Running Locally

```bash
npm run dev
```

Opens on `http://localhost:5173` with hot module replacement.

### Building for Production

```bash
npm run build
npm run preview
```

## Features

### Core Features
- **Browse Events** — View all upcoming events with search, category filter, and sorting
- **Event Details** — Detailed view with AI-powered insights
- **User Authentication** — Register, Login, Logout with JWT
- **Book Seats** — Interactive seat selector with real-time price calculation
- **Manage Bookings** — View and cancel bookings from dashboard
- **Responsive Design** — Mobile-first with smooth animations

### AI Features (Powered by Groq)
- **Smart Search** — Describe what you're looking for in natural language
- **AI Recommendations** — Get personalized event picks based on your preferences
- **Event Insights** — AI-generated analysis of event popularity and tips
- **Floating AI Assistant** — Accessible from any page

### UX Enhancements
- Skeleton loading states
- Toast notifications for all actions
- Smooth page transitions
- Interactive seat availability bar
- Booking confirmation modal
- Mobile-responsive hamburger menu
- Pulse animation on AI assistant button

## Pages

| Route | Description | Auth Required |
|---|---|---|
| `/` | Homepage with hero, featured events, CTA | No |
| `/events` | Browse all events with search & filters | No |
| `/events/:id` | Event details with booking & AI insights | No |
| `/login` | Sign in | No |
| `/register` | Create account | No |
| `/dashboard` | User profile & quick actions | Yes |
| `/my-bookings` | View & manage bookings | Yes |

## Design Decisions

### Optimistic UI with Graceful Fallback
The UI updates immediately on booking/cancellation, then refreshes from the server. If AI features are unavailable, the app degrades gracefully with traditional search.

### Tailwind CSS Custom Design System
A cohesive design system with custom color tokens, glass morphism effects, and consistent component patterns built on Tailwind utilities.

### Component Architecture
- `Navbar` — Glass-morphism sticky nav with mobile menu
- `EventCard` — Reusable card with seat availability visualization
- `BookingModal` — Animated modal with seat counter
- `AIAssistant` — Floating chatbot-style AI assistant
- `ProtectedRoute` — Auth guard wrapper

### Vite Proxy for Development
API requests are proxied through Vite in development to avoid CORS issues locally. In production, the deployed frontend communicates with the deployed backend directly.

## Deployment (Vercel)

```bash
# From the frontend directory
vercel

# Or deploy with Vercel CLI
vercel --prod
```

Set the environment variable `VITE_API_URL` to your deployed backend URL in Vercel project settings.

## Assumptions

- The backend API is running and accessible
- CORS is properly configured on the backend for the deployed frontend URL
- Images are loaded from external URLs (Unsplash)
- Demo credentials are shown on the login page for easy testing
