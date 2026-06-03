<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Next-Gen Learning Dashboard

A modern AI-powered learning dashboard built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Gemini API**.

## Features

- 🚀 Built with **Next.js 15** - React framework for production
- 🤖 **Gemini API** integration for AI-powered learning assistance
- 🗄️ **Supabase** for backend and authentication
- 🎨 **Tailwind CSS** for responsive UI
- 📱 Full TypeScript support
- ⚡ API routes for backend functionality
- 🔐 Environment-based configuration

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API
- **Database**: Supabase
- **Runtime**: Node.js

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Gemini API Key** (get one at https://ai.google.dev)
- **Supabase Account** (optional, for backend features)

## Getting Started

### 1. Clone and Install

```bash
git clone https://github.com/MechSayandip17/Next-gen-learning-dashboard-.git
cd Next-gen-learning-dashboard-
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Note**: Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Keep sensitive keys (like `GEMINI_API_KEY`) private.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build optimized production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint and TypeScript checks |
| `npm run clean` | Remove `.next` build directory |

## Project Structure

```
app/
├── api/                 # API routes (replaces Express)
│   └── gemini/         # Gemini API endpoint
├── layout.tsx          # Root layout
├── page.tsx            # Home page
└── globals.css         # Global styles

components/            # Reusable React components

public/               # Static assets

tsconfig.json         # TypeScript configuration
next.config.ts        # Next.js configuration
tailwind.config.ts    # Tailwind CSS configuration
```

## API Routes

### POST `/api/gemini`

Generate AI responses using Gemini API.

**Request:**
```json
{
  "prompt": "What is machine learning?"
}
```

**Response:**
```json
{
  "text": "Machine learning is..."
}
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com/):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy with one click

### Deploy on Other Platforms

This is a standard Next.js application and can be deployed to:
- AWS (Amplify, EC2)
- Google Cloud (App Engine, Cloud Run)
- Azure (App Service)
- Railway, Render, Heroku, etc.

## Contributing

Contributions are welcome! Please feel free to submit pull requests.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with detailed information
3. Contact via email

---

**Made with ❤️ by [MechSayandip17](https://github.com/MechSayandip17)**
