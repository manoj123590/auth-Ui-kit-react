# Neumorphic Auth UI Kit

A complete React authentication UI kit featuring beautiful neumorphic design (soft UI) with email/password authentication, OTP verification, and Google login integration.

![Neumorphic Design](https://img.shields.io/badge/Design-Neumorphic-667eea)
![React](https://img.shields.io/badge/React-18-61dafb)
![Firebase](https://img.shields.io/badge/Firebase-Auth-orange)

## ✨ Features

- 🎨 **Neumorphic Design** - Beautiful soft UI with realistic shadows and depth
- 🔐 **Email/Password Authentication** - Complete login and registration flow
- 📱 **OTP Verification** - Phone number verification with SMS OTP
- 🌐 **Google OAuth** - One-click Google sign-in
- 🔒 **Password Reset** - Forgot password functionality
- 📱 **Fully Responsive** - Mobile-first design approach
- ⚡ **Reusable Hooks** - Custom hooks for authentication logic
- 🎭 **Smooth Animations** - Micro-interactions and transitions
- 🎯 **Form Validation** - Client-side validation with error handling
- 💪 **Password Strength** - Visual password strength indicator
- 🔄 **Protected Routes** - Route protection with authentication checks

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure Firebase**
   
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project or select existing one
   - Go to Project Settings > General
   - Scroll to "Your apps" and click the web icon (</>)
   - Copy your Firebase configuration
   - Open `src/config/firebase.js` and replace the config object

3. **Enable Authentication Methods**
   
   In Firebase Console:
   - Go to Authentication > Sign-in method
   - Enable **Email/Password**
   - Enable **Google**
   - Enable **Phone** (for OTP)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
auth-ui-kit/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   └── OTPInput.jsx
│   │   └── auth/            # Authentication components
│   │       ├── LoginForm.jsx
│   │       ├── RegisterForm.jsx
│   │       ├── OTPVerification.jsx
│   │       ├── GoogleLoginButton.jsx
│   │       └── ForgotPassword.jsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useOTP.js
│   │   └── useGoogleAuth.js
│   ├── pages/               # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── OTP.jsx
│   │   └── ForgotPasswordPage.jsx
│   ├── styles/              # CSS files
│   │   ├── index.css
│   │   ├── neumorphic.css
│   │   └── animations.css
│   ├── config/
│   │   └── firebase.js      # Firebase configuration
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
└── package.json
```

## 🎨 Design System

### Neumorphic Components

All components follow the neumorphic design pattern with:
- Soft shadows creating embossed/debossed effects
- Subtle gradients and light backgrounds
- Smooth transitions and micro-animations
- Modern, premium aesthetic

### Available Components

#### UI Components
- **Button** - Multiple variants (primary, secondary, google)
- **Input** - With label, error states, and password toggle
- **Card** - Raised, inset, and glassmorphism variants
- **OTPInput** - 6-digit OTP input with auto-focus

#### Authentication Components
- **LoginForm** - Email/password login with validation
- **RegisterForm** - Registration with password strength indicator
- **GoogleLoginButton** - Google OAuth integration
- **OTPVerification** - Phone verification with countdown timer
- **ForgotPassword** - Password reset flow

## 🔧 Custom Hooks

### useAuth
```javascript
const { user, loading, error, login, register, logout, resetPassword } = useAuth();
```

### useGoogleAuth
```javascript
const { signInWithGoogle, loading, error } = useGoogleAuth();
```

### useOTP
```javascript
const { sendOTP, verifyOTP, resendOTP, countdown, loading, error } = useOTP();
```

## 🎯 Usage Examples

### Login
```javascript
import { useAuth } from './hooks/useAuth';

const { login, loading, error } = useAuth();

const handleLogin = async (email, password) => {
  try {
    await login(email, password);
    // Redirect to dashboard
  } catch (err) {
    console.error(err);
  }
};
```

### Register
```javascript
const { register, loading, error } = useAuth();

const handleRegister = async (email, password, displayName) => {
  try {
    await register(email, password, displayName);
    // Redirect to dashboard
  } catch (err) {
    console.error(err);
  }
};
```

### Google Login
```javascript
import { useGoogleAuth } from './hooks/useGoogleAuth';

const { signInWithGoogle, loading } = useGoogleAuth();

const handleGoogleLogin = async () => {
  try {
    await signInWithGoogle();
    // Redirect to dashboard
  } catch (err) {
    console.error(err);
  }
};
```

### OTP Verification
```javascript
import { useOTP } from './hooks/useOTP';

const { sendOTP, verifyOTP, countdown } = useOTP();

// Send OTP
await sendOTP('+1234567890');

// Verify OTP
await verifyOTP('123456');
```

## 🎨 Customization

### Colors
Edit CSS variables in `src/styles/index.css`:
```css
:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --accent: #f093fb;
  /* ... */
}
```

### Neumorphic Shadows
Adjust shadow values in `src/styles/index.css`:
```css
:root {
  --neu-shadow-raised: 
    9px 9px 16px var(--neu-shadow-dark),
    -9px -9px 16px var(--neu-shadow-light);
}
```

## 📱 Responsive Design

The UI kit is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔒 Security Notes

- Never commit your Firebase configuration with real credentials
- Use environment variables for production
- Enable Firebase security rules
- Implement rate limiting for authentication attempts

## 📝 License

MIT License - feel free to use this in your projects!

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📧 Support

For questions or issues, please open an issue on GitHub.

---

Built with ❤️ using React, Firebase, and Neumorphic Design
