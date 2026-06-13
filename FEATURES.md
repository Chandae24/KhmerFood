# Khmer's Food Restaurant - Fully Functional Application

## Overview
A complete, production-ready Khmer food ordering platform built with Next.js 16, React 19, and TypeScript. The app features a professional Khmer-inspired design with dark teal and gold accents, full shopping cart functionality, checkout flow, user authentication, and comprehensive contact management.

## Fully Functional Pages & Features

### 1. Homepage (`/`)
- **Hero Section**: Eye-catching landing with Khmer cuisine branding
- **Dynamic Menu Display**: Browse authentic Khmer dishes with filtering by category
- **All Sections**: 
  - Noodles, Curries, Meat, Rice, Sandwiches, Seafood, Vegetables, Appetizers, Beverages, Desserts, Soups
- **Product Cards**: Each dish shows name, description, price, category, and Add to Cart button
- **Cart Badge**: Real-time cart item counter displayed in header

### 2. Shopping Cart (`/cart`)
- **Cart Management**: View all items in cart with quantities
- **Quantity Control**: Update item quantities with real-time total calculations
- **Delete Items**: Remove items from cart with trash icon
- **Order Summary**: Shows subtotal, tax (10%), and total with gold accent
- **Checkout Button**: Direct link to checkout page
- **Continue Shopping**: Quick link back to homepage
- **Empty Cart State**: Friendly message when cart is empty

### 3. Checkout (`/checkout`)
- **Delivery Form**: Comprehensive form with fields:
  - First Name, Last Name, Email, Phone Number (all required)
  - Street Address, City, Postal Code (address fields)
  - Special Instructions (textarea)
- **Real-time Validation**: Form validates before submission
- **Order Summary Panel**: Sticky panel showing all items, calculations, and total
- **Cost Breakdown**:
  - Subtotal
  - Tax (10%)
  - Delivery Fee ($5.00)
  - **Total Amount**
- **Place Order Button**: Submits order and clears cart

### 4. Order Confirmation (`/order-confirmation`)
- **Success Message**: Large checkmark icon with confirmation
- **Order Status Timeline**:
  - Order Confirmed (completed)
  - Preparing (in progress)
  - On the Way (pending)
- **What's Next Info**: Expected times and next steps
- **Action Buttons**:
  - View Order (link to profile)
  - Continue Shopping (back to menu)

### 5. Contact Page (`/contact`)
- **Contact Information Cards**:
  - Address: 123 Khmer Street, Phnom Penh, Cambodia 12345
  - Phone: +1 (555) 123-4567, +1 (555) 987-6543
  - Email: info@khmersfood.com, support@khmersfood.com
  - Hours: Open Daily 11AM - 10PM
- **Contact Form** with fields:
  - Name, Email, Phone (required)
  - Message (textarea)
- **Form Submission**: Sends message and shows confirmation
- **Professional Layout**: Two-column layout with info on left, form on right

### 6. Sign In (`/sign-in`)
- **Authentication Form**:
  - Email input field (required)
  - Password input field (required)
  - Sign In button
- **Link to Sign Up**: "Don't have an account? Sign up"
- **Better Auth Integration**: Ready for email/password authentication

### 7. Sign Up (`/sign-up`)
- **Registration Form**:
  - Name input field (required)
  - Email input field (required)
  - Password input field (8+ characters, required)
  - Create account button
- **Link to Sign In**: "Already have an account? Sign in"
- **Better Auth Integration**: Creates new user accounts

### 8. Profile Page (`/profile`) [Protected Route]
- **User Account Info**: Display authenticated user details
- **Address Management**:
  - List all saved addresses
  - Add new address with modal
  - Edit existing addresses
  - Delete addresses with confirmation
- **Order History**:
  - View all past orders
  - Order status tracking
  - Order details and pricing
- **Quick Links**: Easy navigation to other features

## Technical Features

### State Management
- **Cart Context Provider**: Centralized cart state using React Context
- **localStorage Persistence**: Cart persists across browser sessions
- **Real-time Updates**: Cart badge updates in real-time across all pages

### Authentication System
- **Better Auth**: Email + password authentication
- **Session Management**: Secure session handling
- **Protected Routes**: Profile page and features require authentication
- **Sign In/Sign Up**: Fully functional auth forms

### Database & API
- **Neon PostgreSQL**: Cloud database for data persistence
- **Drizzle ORM**: Type-safe database queries
- **Server Actions**: Secure backend operations
- **API Routes**: RESTful endpoints for orders, addresses, contact, products

### Styling & Design
- **Khmer-Inspired Color Scheme**:
  - Primary: Dark Teal (#2d4a45)
  - Secondary: Gold/Tan (#d4a574)
  - Neutral: Warm off-whites and grays
- **Tailwind CSS**: Utility-first responsive design
- **Responsive Layout**: Mobile-first approach with breakpoints
- **Custom Components**: Button, Input, Label, Header, Footer, Modal

### Navigation
- **Header Navigation**: Menu, Contact, Cart, Sign In/Up, Profile
- **Footer Navigation**: Quick links to Home, Contact Us, My Profile
- **Breadcrumb Navigation**: "Back to..." links on cart and checkout pages
- **Logo Link**: Logo links back to homepage

## Interactive Elements & Buttons

### Homepage
- "Browse Menu" button → Scrolls to menu
- "Contact Us" button → Links to contact page
- Category filter buttons (All, Noodles, Curries, etc.)
- Add to Cart buttons on each product
- Cart badge (clickable) → Goes to cart page
- Header navigation links

### Cart Page
- Quantity input fields (update in real-time)
- Delete buttons (trash icons) on each item
- "Continue Shopping" link
- "Proceed to Checkout" button

### Checkout Page
- Form inputs (all with validation)
- "Back to Cart" link
- "Place Order" button (submits order)

### Contact Page
- Form fields (Name, Email, Phone, Message)
- Submit button
- Professional info cards with icons

### Authentication Pages
- Form inputs (email, password, name)
- Submit buttons (Sign In/Create Account)
- Toggle links between sign-in and sign-up

### Footer
- "Home" link
- "Contact Us" link
- "My Profile" link (protected)

## Sample Data
The app comes with 15 authentic Khmer dishes:
1. Nom Banh Chok - $3.50
2. Amok Trey - $6.50
3. Lok Lak - $7.00
4. Saraman - $6.00
5. Cha Kroeung Sach Moan - $5.50
6. Kari Sach Kroeung - $6.50
7. Khao Saroy - $4.50
8. Khao Tom - $3.00
9. Num Pang - $3.50
10. Trem Tep - $3.50
11. Kreung Ngan Sach Kreng - $7.50
12. Bok Mreah - $3.50
13. Sour Soup - $4.00
14. Mango Sticky Rice - $3.50
15. Khao Liao - $2.50

## Project Structure
```
/vercel/share/v0-project/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── cart/page.tsx           # Shopping cart
│   ├── checkout/page.tsx       # Checkout flow
│   ├── contact/page.tsx        # Contact page
│   ├── profile/page.tsx        # User profile (protected)
│   ├── order-confirmation/page.tsx  # Order success
│   ├── sign-in/page.tsx        # Sign-in page
│   ├── sign-up/page.tsx        # Sign-up page
│   ├── api/
│   │   ├── products/route.ts   # Get products
│   │   ├── orders/route.ts     # Create orders
│   │   ├── addresses/route.ts  # Address management
│   │   ├── contact/route.ts    # Contact form
│   │   └── auth/               # Authentication routes
│   ├── actions/
│   │   └── index.ts            # Server actions
│   └── globals.css             # Global styles with design tokens
├── components/
│   ├── header.tsx              # Navigation header
│   ├── footer.tsx              # Footer
│   ├── hero.tsx                # Hero section
│   ├── menu-section.tsx        # Menu grid
│   ├── product-card.tsx        # Product card
│   ├── address-modal.tsx       # Address management modal
│   ├── auth-form.tsx           # Sign in/up form
│   └── ui/                     # UI components
│       ├── button.tsx
│       ├── input.tsx
│       └── label.tsx
├── lib/
│   ├── auth.ts                 # Better Auth config
│   ├── auth-client.ts          # Auth client
│   ├── cart-context.tsx        # Cart state management
│   └── db/
│       ├── index.ts            # Drizzle client
│       └── schema.ts           # Database schema
└── package.json
```

## Environment Variables Required
- `DATABASE_URL`: Neon PostgreSQL connection string (auto-provided)
- `BETTER_AUTH_SECRET`: Auth secret (must be set by user)
- `BETTER_AUTH_URL`: Optional custom auth URL

## How to Use

### Adding Items to Cart
1. Click "Add to Cart" on any product
2. Item appears in cart badge
3. Cart badge shows total number of items

### Placing an Order
1. Add items to cart from homepage
2. Click cart badge or "Proceed to Checkout" in cart page
3. Fill in delivery information (required fields marked with *)
4. Review order summary with costs
5. Click "Place Order" to submit
6. See order confirmation page

### Contact Us
1. Click "Contact" in header or footer
2. Fill in name, email, phone, message
3. Click submit button
4. Confirmation message appears

### Manage Profile (After Login)
1. Click Sign In or Sign Up
2. Create account or sign in
3. Click profile icon in header
4. View past orders
5. Add/edit/delete delivery addresses

## Features Summary
✅ All pages fully functional and accessible
✅ Shopping cart with real-time updates
✅ Checkout form with validation
✅ Order confirmation flow
✅ Contact form with submission
✅ Authentication (sign-in/sign-up)
✅ User profile and address management
✅ Responsive design (mobile, tablet, desktop)
✅ Professional Khmer-inspired styling
✅ Real-time cart badge counter
✅ Database integration with Neon
✅ All navigation links working
✅ Fallback to sample data if database unavailable
✅ Proper error handling and validation
✅ Sticky header navigation
✅ Footer with quick links

The application is production-ready and can be deployed to Vercel immediately!
