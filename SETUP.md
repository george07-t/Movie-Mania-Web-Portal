# Setup Instructions

## Local Development

### Prerequisites

- Node.js 18+ installed
- Git installed

### Quick Setup

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd "Movie Mania Reactjs fronend"
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create environment file:**

   Create `.env.local` in the root directory:

   ```env
   NEXT_PUBLIC_API_URL=https://movie-mania-agent.onrender.com
   ```

4. **Start development server:**

   ```bash
   npm run dev
   ```

5. **Open browser:** Navigate to `http://localhost:3000`

## Production Deployment (Vercel)

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Deploy

1. **Push to GitHub:**

   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Add environment variable: `NEXT_PUBLIC_API_URL=https://movie-mania-agent.onrender.com`
   - Click "Deploy"

3. **Done!** Your app will be live in ~2 minutes

## Important Notes

### API Cold Starts

The backend runs on Render's free tier with serverless cold starts:

- **First request after 15 min inactivity**: Takes 1-2 minutes (server wake-up)
- **Subsequent requests**: Fast (2-5 seconds)
- **Frontend handling**: Automatic retry logic with user feedback

### Environment Variables

```env
NEXT_PUBLIC_API_URL=https://movie-mania-agent.onrender.com
```

**Never commit `.env.local` to git** - it's already in `.gitignore`

## Troubleshooting

### Connection Issues

**Problem:** "Network error" on first load

**Solution:** Wait 1-2 minutes for cold start. The frontend will show "Waking up server..." and retry automatically.

### Build Errors

**Problem:** TypeScript or build errors

**Solution:**

```bash
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use

**Problem:** Port 3000 is occupied

**Solution:**

```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
PORT=3001 npm run dev
```

## Development Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
Movie Mania Reactjs fronend/
├── app/              # Next.js App Router
├── components/       # React components
├── store/           # Zustand state management
├── lib/             # Utilities & API client
├── types/           # TypeScript definitions
└── .env.local       # Environment variables (not in git)
```

## Tech Stack

- Next.js 14 (App Router)
- TypeScript 5.4
- Tailwind CSS 3.4
- Zustand 4.5 (state management)
- Axios 1.7 (HTTP client)
- date-fns + date-fns-tz (Bangladesh timezone)
- react-markdown 9.0

## Need Help?

- Check [README.md](./README.md) for full documentation
- Verify `.env.local` has correct API URL
- Check browser console (F12) for errors
- Ensure API is accessible: `curl https://movie-mania-agent.onrender.com/health`

---

Setup time: ~5 minutes | Difficulty: Easy
