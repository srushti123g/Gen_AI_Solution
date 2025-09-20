# MindSpace - Technical Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Setup Instructions](#setup-instructions)
4. [Features & Functionality](#features--functionality)
5. [API Integration](#api-integration)
6. [Testing Guide](#testing-guide)
7. [Deployment Instructions](#deployment-instructions)
8. [Security & Privacy](#security--privacy)
9. [Contributing](#contributing)

## Project Overview

MindSpace is a mental wellness platform designed specifically for Indian youth, providing confidential AI-powered support through Google's Gemini API. The application focuses on cultural sensitivity, privacy, and accessibility.

### Key Technologies
- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **AI Integration**: Google Gemini Pro API
- **State Management**: React Query
- **UI Components**: Shadcn/ui
- **Build Tool**: Vite
- **Deployment**: Optimized for cloud platforms

## System Architecture

```mermaid
graph TB
    A[User Interface] --> B[React Frontend]
    B --> C[State Management]
    C --> D[API Layer]
    D --> E[Google Gemini API]
    B --> F[Local Storage]
    B --> G[UI Components]
    G --> H[Design System]
    
    subgraph "Client-Side Security"
        F --> I[API Key Storage]
        F --> J[User Preferences]
    end
    
    subgraph "AI Processing"
        E --> K[Response Generation]
        E --> L[Sentiment Analysis]
        E --> M[Crisis Detection]
    end
```

### Component Structure
```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── Hero.tsx           # Landing page hero section
│   ├── Navigation.tsx     # Main navigation
│   ├── ChatInterface.tsx  # AI chat functionality
│   └── Resources.tsx      # Mental health resources
├── pages/
│   ├── Index.tsx          # Main application page
│   └── NotFound.tsx       # 404 error page
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
└── styles/               # Global styles and theme
```

## Setup Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager
- Google Gemini API key (free from Google AI Studio)

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone [repository-url]
   cd mindspace
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:8080`

### Environment Setup
The application uses client-side API key storage for security and user control. Users input their own Gemini API keys through the application interface.

## Features & Functionality

### 1. Landing Page (Hero Section)
- **Purpose**: Introduces the platform and its benefits
- **Key Elements**:
  - Compelling headline emphasizing safety and confidentiality
  - Feature highlights (24/7 availability, cultural sensitivity, privacy)
  - Call-to-action buttons for chat and resources
- **Design**: Calming color palette with therapeutic gradients

### 2. AI Chat Interface
- **Core Functionality**: Real-time conversation with Gemini AI
- **Features**:
  - Secure API key input and storage
  - Message history within session
  - Typing indicators
  - Crisis situation handling
  - Emergency resource provision

#### Chat Implementation
```typescript
// Core chat functionality
const sendMessage = async (message: string) => {
  const response = await callGeminiAPI(message);
  // Process AI response
  // Update chat history
  // Check for crisis indicators
};
```

### 3. Resource Center
- **Content Categories**:
  - Understanding Mental Health
  - Self-Care & Wellness
  - Relationships & Social Support
  - Crisis Support
- **Interactive Elements**:
  - Resource cards with detailed information
  - Emergency helpline numbers for India
  - Educational content tailored for youth

### 4. Navigation System
- **Smooth Transitions**: Between different app sections
- **State Management**: Tracks current section
- **Responsive Design**: Adapts to all screen sizes

## API Integration

### Google Gemini Integration

The application integrates with Google's Gemini Pro API for AI-powered conversations.

#### API Configuration
```typescript
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

const callGeminiAPI = async (userMessage: string) => {
  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt + userMessage }]
      }]
    })
  });
  return response.json();
};
```

#### Prompt Engineering
The AI is configured with a specialized prompt for mental health support:

- **Context**: Mental wellness support for Indian youth
- **Tone**: Empathetic, non-judgmental, supportive
- **Cultural Awareness**: Indian family dynamics, academic pressures
- **Safety**: Crisis detection and appropriate resource referral
- **Boundaries**: Clear limitations of AI support vs. professional help

## Testing Guide

### Manual Testing Scenarios

#### 1. Basic Chat Functionality
1. Open the application
2. Navigate to chat section
3. Enter API key when prompted
4. Send a test message: "I'm feeling stressed about exams"
5. Verify AI responds appropriately
6. Test multiple conversation turns

#### 2. Crisis Detection
1. Send a message indicating severe distress
2. Verify the AI provides appropriate support
3. Check that crisis resources are offered
4. Ensure emergency helplines are displayed

#### 3. API Key Management
1. Test initial API key setup
2. Verify key persistence across sessions
3. Test key modification functionality
4. Ensure security of key storage

#### 4. Resource Center
1. Navigate through all resource categories
2. Verify content loads correctly
3. Test helpline number display
4. Check responsive design on mobile

#### 5. Navigation & UI
1. Test section switching (Hero → Chat → Resources)
2. Verify responsive design across devices
3. Check accessibility features
4. Test dark/light mode compatibility

### Performance Testing
- **Load Time**: Initial page load under 3 seconds
- **Response Time**: AI responses within 5 seconds
- **Mobile Performance**: Smooth operation on low-end devices
- **Bandwidth**: Functional on slow connections

## Deployment Instructions

### Using Lovable Platform
1. Click "Publish" button in Lovable editor
2. Your app will be deployed automatically
3. Custom domain can be connected in project settings

### Manual Deployment
```bash
# Build for production
npm run build

# Deploy to your preferred platform
# (Vercel, Netlify, Firebase, etc.)
```

### Environment Configuration
- Ensure HTTPS is enabled for security
- Configure proper Content Security Policy headers
- Set up error monitoring and analytics

## Security & Privacy

### Data Protection
- **No Server Storage**: All user data remains on client-side
- **Local API Keys**: Stored in browser localStorage only
- **HTTPS Communication**: All API calls encrypted
- **No Personal Data**: Platform doesn't collect user information

### Privacy Features
- **Anonymous Usage**: No account creation required
- **Session-Based**: Chat history doesn't persist between sessions
- **Client-Side Processing**: Sensitive operations happen locally

### Crisis Protocol
When the AI detects potential crisis situations:
1. Immediate supportive response
2. Display of emergency helplines
3. Encouragement to seek professional help
4. Clear boundaries about AI limitations

## Contributing

### Code Standards
- TypeScript for type safety
- ESLint and Prettier for code formatting
- Semantic component naming
- Comprehensive commenting for complex logic

### Design System
- Use predefined color variables from `index.css`
- Follow accessibility guidelines (WCAG 2.1)
- Maintain consistent spacing and typography
- Test across different devices and browsers

### Mental Health Guidelines
- Ensure all content is reviewed by mental health professionals
- Maintain empathetic and non-judgmental language
- Provide clear disclaimers about AI limitations
- Always include crisis resources

## Support & Resources

### For Developers
- Lovable Documentation: https://docs.lovable.dev/
- React Documentation: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
- Google Gemini API: https://ai.google.dev/

### For Mental Health
- National Institute of Mental Health and Neurosciences (NIMHANS)
- Indian Association of Clinical Psychologists
- The Live Love Laugh Foundation

---

**Note**: This documentation is a living document and should be updated as the platform evolves. For questions or contributions, please refer to the project's GitHub repository or contact the development team.