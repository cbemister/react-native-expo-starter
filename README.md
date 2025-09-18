# React Native Expo Starter

A comprehensive React Native starter template built with Expo, featuring authentication, theming, database integration, and modern development practices.

## 🚀 Features

- **React Native + Expo** - Cross-platform mobile development
- **TypeScript** - Type-safe development
- **Authentication System** - Mock and real authentication support
- **Theme System** - Light/dark mode with CSS modules
- **Database Integration** - Neon PostgreSQL ready
- **Navigation** - React Navigation v6 with TypeScript
- **State Management** - Context API with custom hooks
- **CSS Modules** - Component-scoped styling (no Tailwind)
- **Mobile-First Design** - Responsive design principles
- **CI/CD Pipeline** - GitHub Actions + Netlify deployment
- **Code Quality** - ESLint, Prettier, TypeScript
- **Testing Ready** - Jest and React Native Testing Library

## 📱 Screenshots

| Light Mode | Dark Mode |
|------------|-----------|
| ![Light Mode](docs/screenshots/light-mode.png) | ![Dark Mode](docs/screenshots/dark-mode.png) |

## 🛠 Tech Stack

- **Frontend**: React Native, Expo SDK 54
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **Styling**: CSS Modules
- **State**: React Context API
- **Database**: Neon PostgreSQL
- **Authentication**: Mock service (extensible)
- **Testing**: Jest, React Native Testing Library
- **CI/CD**: GitHub Actions, Netlify
- **Code Quality**: ESLint, Prettier

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (Mac) or Android Studio

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/react-native-expo-starter.git
   cd react-native-expo-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on your preferred platform**
   ```bash
   # iOS (requires Mac)
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database Configuration
NEON_DATABASE_URL=postgresql://username:password@hostname/database?sslmode=require

# Authentication Configuration
AUTH_MODE=mock # Options: mock, firebase, auth0, supabase

# API Configuration
API_BASE_URL=https://api.yourapp.com
```

### Database Setup (Neon)

1. Create a [Neon](https://neon.tech) account
2. Create a new database
3. Copy the connection string to `NEON_DATABASE_URL`
4. Run migrations: `npm run db:migrate`

## 🎨 Theming

The app includes a comprehensive theming system with light and dark modes:

### Theme Structure

```typescript
interface Theme {
  mode: 'light' | 'dark';
  colors: Colors;
  spacing: Spacing;
  typography: Typography;
  breakpoints: Breakpoints;
}
```

### Using Themes

```tsx
import { useTheme } from '@contexts/ThemeContext';

const MyComponent = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>Hello World</Text>
    </View>
  );
};
```

## 🔐 Authentication

### Mock Authentication

For development and testing:

```tsx
// Default demo credentials
Email: demo@example.com
Password: password123
```

### Real Authentication

Switch `AUTH_MODE` in `.env` to integrate with:
- Firebase Auth
- Auth0
- Supabase Auth
- Custom API

## 🗂 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ui/             # Base UI components (Button, Input, etc.)
├── contexts/           # React Context providers
├── hooks/              # Custom React hooks
├── navigation/         # Navigation configuration
├── screens/            # Screen components
│   ├── auth/          # Authentication screens
│   └── main/          # Main app screens
├── services/           # API and external services
├── styles/             # Global styles and themes
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Web Deployment (Netlify)

1. Connect your repository to Netlify
2. Set build command: `npm run build:web`
3. Set publish directory: `dist`
4. Deploy!

### Mobile Deployment

```bash
# Build for production
npm run build:android
npm run build:ios

# Or use EAS Build
npx eas build --platform all
```

## 📱 Available Scripts

```bash
# Development
npm start              # Start Expo development server
npm run android        # Run on Android
npm run ios           # Run on iOS
npm run web           # Run on web

# Building
npm run build:web     # Build for web
npm run build:android # Build for Android
npm run build:ios     # Build for iOS

# Code Quality
npm run lint          # Run ESLint
npm run lint:fix      # Fix ESLint issues
npm run format        # Format with Prettier
npm run type-check    # TypeScript type checking

# Testing
npm test              # Run tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run tests with coverage

# Validation
npm run validate      # Run all checks (type, lint, test)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo](https://expo.dev) for the amazing development platform
- [React Navigation](https://reactnavigation.org) for navigation
- [Neon](https://neon.tech) for serverless PostgreSQL
- [React Native Community](https://github.com/react-native-community) for tools and libraries

## 📞 Support

- 📧 Email: support@yourapp.com
- 💬 Discord: [Join our community](https://discord.gg/yourserver)
- 📖 Documentation: [docs.yourapp.com](https://docs.yourapp.com)

---

Made with ❤️ by [Your Name](https://github.com/yourusername)
