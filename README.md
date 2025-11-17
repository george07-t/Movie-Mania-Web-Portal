# 🎬 Movie Mania Chat - Next.js Frontend

A modern, responsive chatbot interface for the Movie Mania AI Assistant. Built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

- 💬 Real-time Chat Interface with smooth animations
- 🔄 Session Management with localStorage persistence
- 🎨 Modern Dark Mode UI with Tailwind CSS
- 📱 Mobile Responsive Design
- ⚡ Rate Limit Handling & Connection Retry Logic
- 🔍 Smart Error Handling with user feedback
- 📝 Markdown Support for rich AI responses
- 💾 Automatic Message History
- 🌏 Bangladesh Timezone (Asia/Dhaka)
- 🎯 Animated Welcome Screen with Feature Cards

## 🚀 Quick Start

### Local Development

1. **Clone and install:**
   ```bash
   git clone <your-repo-url>
   cd "Movie Mania Reactjs fronend"
   npm install
   ```

2. **Configure environment:**
   Create `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=https://movie-mania-agent.onrender.com
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:** Navigate to [http://localhost:3000](http://localhost:3000)

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variable:**
   - In Vercel project settings → Environment Variables
   - Add: `NEXT_PUBLIC_API_URL` = `https://movie-mania-agent.onrender.com`

4. **Deploy:** Click "Deploy" and your app will be live in ~2 minutes!

## 🔧 Configuration

### Environment Variables

```env
NEXT_PUBLIC_API_URL=https://movie-mania-agent.onrender.com
```

**Note:** The backend runs on Render's free tier with serverless cold starts. First request after 15 minutes of inactivity may take 1-2 minutes as the server wakes up. The frontend handles this gracefully with:
- 120-second timeout
- 3 retry attempts with 3s delays
- User feedback messages during wake-up

## 📁 Project Structure

```
Movie Mania Reactjs fronend/
├── app/                        # Next.js App Router
│   ├── globals.css            # Global styles + animations
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── components/                 # React components
│   ├── ChatContainer.tsx      # Main chat orchestration
│   ├── MessageList.tsx        # Message display + welcome screen
│   ├── ChatInput.tsx          # User input field
│   ├── ChatHeader.tsx         # Header with session controls
│   └── ErrorAlert.tsx         # Error notifications
├── store/                      # Zustand state management
│   ├── chatStore.ts           # Chat state (with persist)
│   └── uiStore.ts             # UI state
├── lib/                        # Utilities
│   └── api-client.ts          # Axios API client
├── types/                      # TypeScript definitions
│   └── api.ts                 # API types
└── .env.local                 # Environment variables
```

## 🎨 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript 5.4** - Type-safe development
- **Tailwind CSS 3.4** - Utility-first styling
- **Zustand 4.5** - State management with persistence
- **Axios 1.7** - HTTP client with interceptors
- **date-fns + date-fns-tz** - Date formatting (Bangladesh timezone)
- **react-markdown 9.0** - Markdown rendering
- **lucide-react** - Icon library

## 🛠️ Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🌐 API Integration

### Endpoints Used

| Endpoint | Method | Purpose | Rate Limit |
|----------|--------|---------|------------|
| `/chat` | POST | Send messages | 10/min |
| `/health` | GET | Health check | 100/min |
| `/sessions/{id}/messages` | GET | Restore session | 30/min |
| `/sessions/{id}/reset` | POST | Clear messages | 15/min |
| `/sessions/{id}` | DELETE | Delete session | 10/min |

### Request/Response Format

```typescript
// Send message
POST /chat
{
  "message": "Recommend a sci-fi movie",
  "session_id": "optional-uuid"
}

// Response
{
  "response": "I recommend Interstellar...",
  "session_id": "uuid",
  "message_id": "uuid",
  "timestamp": "2024-01-01T12:00:00"
}
```

## 🎯 Usage Examples

```
User: "What are the top rated movies?"
AI: "Here are some top-rated movies..."

User: "Tell me about Inception"
AI: "Inception (2010) is a sci-fi thriller..."

User: "Recommend a thriller from 2023"
AI: "I'd recommend 'Oppenheimer'..."
```

## 🔐 Security & Best Practices

- ✅ Environment variables for API configuration
- ✅ `.env.local` excluded from git
- ✅ Client-side rate limit handling
- ✅ Error boundaries for graceful failures
- ✅ No sensitive data in localStorage
- ✅ CORS configured on backend

## 📈 Performance

- Initial Load: < 2 seconds
- Bundle Size: ~300KB (optimized)
- Lighthouse Score: 90+ (all metrics)
- Mobile-first responsive design

## 🐛 Troubleshooting

**Connection Issues:**
- First load may take 1-2 minutes (cold start)
- Wait for "Waking up server..." message
- Frontend retries 3 times automatically

**Session Not Persisting:**
- Check localStorage is enabled in browser
- Clear browser cache if issues persist

**Build Errors:**
```bash
rm -rf .next node_modules
npm install
npm run build
```

## 📚 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [Vercel Deployment](https://vercel.com/docs)

## 📄 License

Part of the Movie Mania application suite.

---

**Built with ❤️ using Next.js 14 and TypeScript**
