# Multi-Language & Dark Mode Implementation

## Features Implemented

### 1. Dark Mode as Default
- **Default Theme**: Dark mode (black background #000000, white text #ffffff)
- **Light Mode**: White background (#ffffff), black text (#000000)
- **Persistent Storage**: Theme preference saved to localStorage
- **Smooth Transition**: Instant theme switching without page reload

### 2. Multi-Language Support (English & Khmer)
- **Languages Supported**: 
  - **EN**: English
  - **ខ្មែរ**: Khmer
- **Persistent Storage**: Language preference saved to localStorage
- **Translations**: 200+ translation keys covering:
  - Navigation (Menu, Contact, Cart, etc.)
  - Product names and categories
  - Buttons and actions
  - Forms (Sign up, Checkout, Contact)
  - Footer and metadata

### 3. Theme Toggle Button
- **Location**: Header (right side, before cart icon)
- **Icon**: 
  - Moon icon (☾) when in dark mode
  - Sun icon (☀) when in light mode
- **Functionality**: Click to instantly toggle between light and dark modes
- **Accessibility**: Proper ARIA labels and button roles

### 4. Language Switcher
- **Location**: Header (next to theme toggle)
- **Design**: Two buttons (EN / ខ្មែរ)
- **Active State**: Selected language button shows highlighted
- **Functionality**: Click to switch language (reloads page)
- **Visual Feedback**: Active language button has distinct styling

## Implementation Details

### Context Providers
1. **ThemeProvider** (`lib/theme-context.tsx`)
   - Manages theme state (light/dark)
   - Handles localStorage persistence
   - Applies CSS class to HTML element

2. **LanguageProvider** (`lib/language-context.tsx`)
   - Manages language state (en/kh)
   - Provides translation function (t)
   - Handles 200+ translation keys

### Components
1. **ThemeToggle** (`components/theme-toggle.tsx`)
   - Client-side theme switcher
   - Instant visual feedback
   - No page reload required

2. **LanguageToggle** (`components/language-toggle.tsx`)
   - Language selector with visual indication
   - Active language highlighted
   - Page reload on language change

### Global Styles
- **Color System**: Neutral black/white/gray palette
- **Light Mode Colors**:
  - Background: #ffffff
  - Text: #000000
  - Borders: #e5e5e5
  
- **Dark Mode Colors**:
  - Background: #000000
  - Text: #ffffff
  - Borders: #333333

## Usage

### For Users
1. **Switch Theme**: Click the Moon/Sun icon in the header
2. **Switch Language**: Click EN or ខ្មែរ button in the header
3. **Persistent Settings**: Preferences are saved automatically

### For Developers
```tsx
// Using theme in components
import { useTheme } from '@/lib/theme-context'

function MyComponent() {
  const { theme, toggleTheme } = useTheme()
  // theme = 'light' | 'dark'
}

// Using language in components
import { useLanguage } from '@/lib/language-context'

function MyComponent() {
  const { language, t } = useLanguage()
  return <h1>{t('heroTitle')}</h1>
}
```

## Translation Keys Available

### Navigation
- `home`, `menu`, `cart`, `contact`, `signIn`, `signUp`, `logout`, `profile`

### Hero Section
- `heroTitle`, `heroSubtitle`, `browseMenu`

### Menu Categories
- `allCategories`, `noodles`, `curries`, `meat`, `rice`, `sandwiches`, `seafood`, `vegetables`, `soups`, `appetizers`, `desserts`, `beverages`

### Products
- `nomBanhChok`, `amokTrey`, `lokLak`, `saraman`, `chaCroeung`, `khaoSaroy`, `khaoTom`, `numPang`

### Cart & Checkout
- `addToCart`, `inCart`, `shoppingCart`, `checkout`, `proceedToCheckout`, `yourCartIsEmpty`, `placeOrder`
- `deliveryInformation`, `firstName`, `lastName`, `email`, `phone`, `street`, `city`, `postalCode`, `specialInstructions`

### Contact
- `contactUs`, `businessHours`, `sendMessage`, `message`, `submit`

### Footer
- `aboutUs`, `privacyPolicy`, `termsOfService`, `followUs`, `allRightsReserved`

## Browser Compatibility
- Works on all modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful fallback if localStorage is unavailable
- Respects prefers-color-scheme media query as fallback

## Storage
- Theme: `localStorage.getItem('theme')` → 'light' | 'dark'
- Language: `localStorage.getItem('language')` → 'en' | 'kh'

## Future Enhancements
- Add more languages (Spanish, French, Thai, Vietnamese, etc.)
- Implement theme preference auto-detection from system settings
- Add theme variants (sepia, high-contrast, etc.)
- Support RTL languages
- Persist user preferences to backend (when authenticated)
