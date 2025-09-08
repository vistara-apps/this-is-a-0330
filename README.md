# IdeaSpark 💡

**Ignite your imagination, manifest your ideas.**

IdeaSpark is an AI-powered web application that helps users transform vague ideas into tangible concepts and prototypes. Built with React, Supabase, and OpenAI.

## 🚀 Features

### Core Features
- **🧠 AI Idea Expander**: Transform vague concepts into detailed, actionable ideas with AI-generated "what if" scenarios
- **🎨 AI Concept Visualizer**: Generate visual mockups and prototypes using DALL-E 3
- **🔄 Interactive Scenario Simulator**: Test user journeys and validate concepts with AI-powered UX analysis
- **🗺️ Mind Map & Ideation Board**: Organize thoughts and create visual mind maps with AI integration

### Technical Features
- **🔐 Secure Authentication**: User registration and login with Supabase Auth
- **💾 Real-time Database**: Project and idea management with Supabase
- **🤖 AI Integration**: OpenAI GPT-4 and DALL-E 3 for idea expansion and visualization
- **📱 Responsive Design**: Modern UI with Tailwind CSS and custom design system
- **⚡ Fast Performance**: Built with Vite and optimized for speed

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **AI Services**: OpenAI GPT-4, DALL-E 3
- **UI Components**: Custom components with Lucide React icons
- **State Management**: React Context API
- **Styling**: Tailwind CSS with custom design tokens

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- A Supabase account and project
- An OpenAI API account with credits

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ideaspark
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Fill in your environment variables:
```env
# OpenAI Configuration
VITE_OPENAI_API_KEY=your_openai_api_key_here

# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Application Configuration
VITE_APP_NAME=IdeaSpark
VITE_APP_VERSION=1.0.0
```

### 4. Database Setup
1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the SQL script from `database/schema.sql`
4. This will create all necessary tables and security policies

### 5. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` to see your application running!

## 🔧 Configuration

### OpenAI Setup
1. Create an account at [OpenAI](https://platform.openai.com/)
2. Generate an API key from the API keys section
3. Add credits to your account for API usage
4. Add the API key to your `.env` file

### Supabase Setup
1. Create a new project at [Supabase](https://supabase.com/)
2. Go to Settings > API to get your project URL and anon key
3. Run the database schema from `database/schema.sql`
4. Configure authentication providers if needed

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Auth/            # Authentication components
│   ├── AIIdeaExpander.jsx
│   ├── ConceptVisualizer.jsx
│   ├── ScenarioSimulator.jsx
│   └── ...
├── contexts/            # React contexts
│   └── AuthContext.jsx
├── lib/                 # External service configurations
│   ├── supabase.js
│   └── openai.js
├── services/            # Database and API services
│   └── database.js
└── ...
```

## 🎨 Design System

IdeaSpark uses a custom design system built with Tailwind CSS:

### Colors
- **Primary**: `hsl(240 70% 50%)` - Main brand color
- **Accent**: `hsl(180 70% 50%)` - Secondary accent color
- **Background**: `hsl(210 20% 97%)` - Light background
- **Surface**: `hsl(210 20% 100%)` - Card backgrounds

### Typography
- **Display**: Large headings (text-5xl font-bold)
- **Heading**: Section headings (text-2xl font-semibold)
- **Body**: Regular text (text-base leading-7)

## 🔒 Security

- **Row Level Security (RLS)**: All database tables use RLS policies
- **Authentication**: Secure user authentication with Supabase Auth
- **API Keys**: Environment variables for sensitive data
- **Data Validation**: Input validation and sanitization

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure environment variables

## 📊 Business Model

IdeaSpark uses a tiered subscription model:

- **Free**: Limited AI generations, basic features
- **Pro ($10/month)**: Advanced AI features, more projects
- **Max ($25/month)**: Team features, priority support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](../../issues) page for existing problems
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

## 🙏 Acknowledgments

- OpenAI for providing powerful AI capabilities
- Supabase for the excellent backend-as-a-service platform
- The React and Tailwind CSS communities for amazing tools

---

**Built with ❤️ by the IdeaSpark team**
