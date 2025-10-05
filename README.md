# Trainova - Educational Platform for Emerging Technologies

A modern, full-stack educational platform built with Next.js, TypeScript, and Supabase. Trainova offers short courses on emerging technologies like AI, blockchain, quantum computing, and more.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15 with App Router, TypeScript, and Tailwind CSS
- **Beautiful UI**: shadcn/ui components with responsive design
- **Authentication**: Supabase Auth with social login support
- **Database**: PostgreSQL with Supabase
- **File Storage**: Supabase Storage for course materials
- **Admin Dashboard**: Complete CMS for course management
- **Student Dashboard**: Personalized learning experience
- **Responsive Design**: Mobile-first approach
- **SEO Optimized**: Meta tags and structured data

## 🏗️ Architecture

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **API**: Next.js API Routes
- **Middleware**: Next.js Middleware for auth

### Deployment
- **Platform**: Vercel
- **CI/CD**: GitHub Actions
- **Environment**: Production-ready configuration

## 📁 Project Structure

```
trainova/
├── .github/
│   └── workflows/
│       └── ci.yaml                 # CI/CD pipeline
├── public/                         # Static assets
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── (auth)/                 # Auth pages
│   │   ├── admin/                  # Admin dashboard
│   │   ├── courses/                # Course pages
│   │   ├── dashboard/              # Student dashboard
│   │   ├── pricing/                # Pricing page
│   │   ├── terms/                  # Terms of service
│   │   ├── globals.css             # Global styles
│   │   ├── layout.tsx              # Root layout
│   │   └── page.tsx                # Home page
│   ├── components/
│   │   ├── ui/                     # shadcn/ui components
│   │   └── layout/                 # Layout components
│   ├── data/
│   │   └── sample-courses.ts       # Sample course data
│   ├── lib/
│   │   ├── supabase.ts             # Supabase client
│   │   ├── supabase-server.ts      # Server-side client
│   │   ├── supabase-middleware.ts  # Auth middleware
│   │   └── utils.ts                # Utility functions
│   ├── types/
│   │   └── database.ts             # Database types
│   └── middleware.ts               # Next.js middleware
├── .env.example                    # Environment variables template
├── components.json                 # shadcn/ui config
├── next.config.ts                  # Next.js config
├── package.json                    # Dependencies
├── tailwind.config.ts              # Tailwind config
├── tsconfig.json                   # TypeScript config
└── README.md                       # This file
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/trainova.git
   cd trainova
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret_key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up Supabase**
   - Create a new Supabase project
   - Run the SQL schema (see Database Setup section)
   - Enable Row Level Security (RLS)
   - Configure authentication providers

5. **Run the development server**
```bash
npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

### Supabase Tables

Create the following tables in your Supabase project:

```sql
-- Profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'instructor', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Courses table
CREATE TABLE courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  duration_hours INTEGER NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  category TEXT NOT NULL,
  instructor TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  video_url TEXT,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enrollments table
CREATE TABLE enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  UNIQUE(user_id, course_id)
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Courses are viewable by everyone" ON courses FOR SELECT USING (published = true);
CREATE POLICY "Admins can manage courses" ON courses FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

CREATE POLICY "Users can view own enrollments" ON enrollments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can enroll in courses" ON enrollments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own enrollments" ON enrollments FOR UPDATE USING (auth.uid() = user_id);
```

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key | Yes |
| `NEXTAUTH_URL` | Your app URL | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth | Yes |
| `NEXT_PUBLIC_APP_URL` | Public app URL | Yes |

## 🚀 Deployment

### Vercel Deployment

1. **Connect your repository to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables

2. **Set up environment variables in Vercel**
   - Add all required environment variables
   - Use production Supabase project

3. **Deploy**
   - Vercel will automatically deploy on push to main branch
   - Custom domain can be configured in Vercel dashboard

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## 🔄 CI/CD Pipeline

The project includes a GitHub Actions workflow (`.github/workflows/ci.yaml`) that:

- Runs on push to `main` and `develop` branches
- Runs on pull requests to `main`
- Installs dependencies
- Runs linting and type checking
- Runs tests
- Builds the application
- Deploys to Vercel (main branch only)

### Required Secrets

Add these secrets to your GitHub repository:

- `VERCEL_TOKEN`: Your Vercel API token
- `VERCEL_ORG_ID`: Your Vercel organization ID
- `VERCEL_PROJECT_ID`: Your Vercel project ID
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key

## 📱 Pages and Features

### Public Pages
- **Home** (`/`): Landing page with hero, featured courses, and features
- **Courses** (`/courses`): Course catalog with filtering and search
- **Course Detail** (`/courses/[id]`): Individual course page with curriculum
- **Pricing** (`/pricing`): Pricing plans and FAQ
- **Terms** (`/terms`): Terms of service
- **Auth** (`/auth`): Sign in and sign up pages

### Protected Pages
- **Dashboard** (`/dashboard`): Student dashboard with progress tracking
- **Admin** (`/admin`): Admin CMS for course management

## 🎨 UI Components

Built with shadcn/ui components:
- Button, Card, Input, Label
- Form, Select, Textarea
- Dialog, Sheet, Alert
- Table, Badge, Avatar
- Navigation Menu, Tabs
- Progress, Alert Dialog

## 🔐 Authentication

- Supabase Auth integration
- Email/password authentication
- Social login (Google, Twitter) - ready for configuration
- Protected routes with middleware
- Role-based access control (student, instructor, admin)

## 📊 Sample Data

The project includes sample data for 3 demo courses:
1. **Introduction to AI and Machine Learning** - Beginner level
2. **Blockchain Development Fundamentals** - Intermediate level  
3. **Quantum Computing Essentials** - Advanced level

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run tests (placeholder)

### Code Style

- ESLint configuration for code quality
- TypeScript for type safety
- Prettier for code formatting
- Conventional commits for commit messages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@trainova.com or create an issue in the GitHub repository.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend as a Service
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Vercel](https://vercel.com/) - Deployment platform