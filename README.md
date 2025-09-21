# HairSavvy AI - Base Mini App

Your Personalized AI Guide to Post-Treatment Hair Care

## Overview

HairSavvy AI is a Base Mini App that provides personalized hair care advice and product recommendations after chemical hair straightening treatments. The app helps users maintain their results and avoid damage through AI-powered guidance.

## Features

### Core Features
- **Damage Control Protocol**: Step-by-step actionable advice for immediate post-treatment care
- **Forbidden Actions List**: Curated list of things to avoid after hair straightening
- **Treatment Differentiation**: Tailored care routines for different straightening methods
- **Product Recommendations**: AI-curated product suggestions with micro-transaction model
- **AI Chat Assistant**: Personalized advice through conversational interface

### Business Model
- Micro-transactions for premium features
- AI-driven personalized plans ($1/month)
- Product recommendation deep-dives ($0.50/recommendation)
- Expert Q&A sessions ($2/session)
- Free basic protocols and guidance

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via MiniKit)
- **AI**: OpenAI API (Google Gemini 2.0 Flash)
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety
- **Components**: Custom UI components with OnchainKit integration

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Base wallet for testing
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hairsavvy-ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Add your API keys:
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
- `OPENAI_API_KEY`: Your OpenAI API key

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main page component
│   ├── providers.tsx      # MiniKit provider setup
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── AppShell.tsx      # Main app layout
│   ├── OnboardingFlow.tsx # User onboarding
│   ├── HairCareDashboard.tsx # Main dashboard
│   └── ...               # Feature components
├── lib/                  # Utilities and types
│   ├── types.ts          # TypeScript definitions
│   ├── utils.ts          # Helper functions
│   └── openai.ts         # AI integration
└── public/               # Static assets
```

## Key Components

### OnboardingFlow
Guides users through initial setup:
- Hair type identification
- Treatment type selection
- Concern assessment
- Preference configuration

### HairCareDashboard
Main interface with tabs for:
- Protocol steps (immediate, daily, weekly, monthly)
- Forbidden actions with severity levels
- Product recommendations with micro-transactions
- AI chat assistant

### AI Integration
- Personalized hair care plan generation
- Real-time chat assistance
- Treatment-specific advice
- Product recommendations

## Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables for Production
Ensure all environment variables are properly set:
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`
- `OPENAI_API_KEY`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

Built with ❤️ for the Base ecosystem
