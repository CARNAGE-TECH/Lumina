# LUMINA

LUMINA is a polished fashion ecommerce demo built as a portfolio project. It presents a premium retail experience with product discovery, search, wishlist, cart persistence, Firebase email/password authentication, and a complete demo checkout flow.

## Features

- Responsive storefront with women, men, and accessories collections
- Product detail pages with gallery, size/color selection, wishlist, and related products
- Search dropdown with live product results
- Persistent shopping bag and wishlist using localStorage
- Firebase email/password account creation and sign-in
- Account dashboard with customer details, bag summary, wishlist summary, and order-history placeholder
- Demo checkout with contact/shipping validation, delivery options, order summary, and confirmation screen
- Empty states for cart, wishlist, filtered collections, and checkout redirects
- Mobile-friendly navigation and search

## Tech Stack

- React
- TypeScript
- React Router
- Tailwind CSS
- Framer Motion
- Firebase Authentication
- Lucide React icons

## Getting Started

Install dependencies:

```powershell
npm.cmd install
```

Start the development server:

```powershell
npm.cmd start
```

Build for production:

```powershell
npm.cmd run build
```

The app runs locally at `http://localhost:3000`.

## Firebase Setup

Create a `.env.local` file with your Firebase web app values:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

In the Firebase Console, enable Authentication with the Email/Password provider. Restart the dev server after changing environment variables.

## Portfolio Notes

This project focuses on the user-facing ecommerce experience rather than payment processing or inventory management. Checkout is intentionally implemented as a demo flow, while authentication is connected to Firebase. The next production-oriented steps would be Stripe payments, Firestore-backed orders, product inventory, and a CMS-managed catalog.
