# HairSavvy AI - Base Mini App

Your Personalized AI Guide to Post-Treatment Hair Care

## Overview

HairSavvy AI is a Base Mini App that provides personalized hair care advice and product recommendations after chemical hair straightening treatments. The app helps users maintain their results and avoid damage through AI-powered guidance.

## Features

### Core Features
- **Damage Control Protocol**: Step-by-step actionable advice for immediate post-treatment care
- **Forbidden Actions List**: Curated list of actions to avoid after straightening
- **Treatment Differentiation**: Tailored care routines for different straightening methods
- **Product Recommendations**: AI-curated product suggestions with affiliate links
- **Trim Advice**: Guidance on when to seek professional trims

### Business Model
- Micro-transactions for premium features
- AI-driven personalized plans ($1/month)
- Product recommendation deep-dives ($0.50/recommendation)
- Expert Q&A sessions ($2/session)
- Basic protocols available for free

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network integration via MiniKit
- **AI**: OpenAI API for personalized advice generation
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Base wallet for testing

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

Fill in your API keys:
- `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key  
- `OPENAI_API_KEY`: Your OpenAI API key

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main page component
│   ├── providers.tsx      # MiniKit provider setup
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components
│   ├── AppShell.tsx      # Main app shell
│   ├── OnboardingFlow.tsx # User onboarding
│   └── HairCareDashboard.tsx # Main dashboard
├── lib/                  # Utilities and services
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Utility functions
│   └── ai-service.ts     # AI service integration
└── public/               # Static assets
```

## Key Components

### OnboardingFlow
Collects user information about their hair treatment:
- Treatment date and type
- Current concerns (including hair flattening/压头发了)
- Treatment history
- Current products used

### HairCareDashboard
Main interface displaying:
- Personalized care protocol
- Forbidden actions list
- Product recommendations
- Trim advice

### AI Service
Integrates with OpenAI to generate personalized advice based on user input.

## Design System

The app uses a custom design system with:
- **Colors**: Primary (purple), Accent (cyan), Surface (white)
- **Typography**: Responsive text scales
- **Spacing**: Consistent spacing tokens
- **Components**: Reusable UI components with variants

## Base Mini App Integration

- Uses MiniKitProvider for Base network integration
- Wallet connection for user identity
- Micro-transaction support for premium features
- Frame-compatible for social sharing

## Development

### Adding New Features
1. Define types in `lib/types.ts`
2. Create components in `components/`
3. Add business logic in `lib/`
4. Update the dashboard or onboarding flow

### Styling Guidelines
- Use Tailwind CSS classes
- Follow the design system tokens
- Ensure mobile-first responsive design
- Use proper semantic HTML

## Deployment

The app is designed to be deployed as a Base Mini App:

1. Build the application:
```bash
npm run build
```

2. Deploy to your hosting platform
3. Configure the Mini App manifest
4. Submit for Base App integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
