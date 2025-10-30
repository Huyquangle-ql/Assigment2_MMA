# E-Commerce Product App

A full-featured React Native e-commerce application built with Expo, featuring product browsing, search, cart management, and persistent storage.

## Features

### ✅ Core Requirements

#### Screens
- **ProductListScreen**: Browse products with search and pagination
- **ProductDetailScreen**: View detailed product information
- **CartScreen**: Manage cart items with quantity controls

#### Functionality
- ✅ Real-time data fetching from FakeStore API
- ✅ Cart management (add/remove/update quantity)
- ✅ Search functionality to filter products
- ✅ Custom `useCart` hook for cart logic
- ✅ Custom `useProducts` hook for product fetching
- ✅ Real-time cart total and item count
- ✅ FlatList with pagination support
- ✅ Context API for global cart state
- ✅ Atomic components (ProductCard, CartItem, PriceSummary)
- ✅ Loading, error, and empty states
- ✅ Responsive design with smooth animations
- ✅ Image loading with proper resize modes
- ✅ ActivityIndicator during API calls

### 🎁 Bonus Features
- ✅ Cart data persistence using AsyncStorage
- ✅ Cart badge showing item count on tab navigator
- ✅ Tax and shipping calculations
- ✅ Free shipping threshold ($50+)
- ✅ Checkout flow with confirmation
- ✅ Pull-to-refresh functionality
- ✅ Search with clear button
- ✅ Product ratings display
- ✅ Smooth press feedback with TouchableOpacity

## Project Structure

```
├── App.js                          # Main app entry with navigation
├── package.json                    # Dependencies
├── src/
│   ├── context/
│   │   └── CartContext.js         # Cart state management with Context API
│   ├── hooks/
│   │   └── useProducts.js         # Custom hooks for product fetching
│   ├── components/
│   │   ├── ProductCard.js         # Product display card
│   │   ├── CartItem.js            # Cart item with quantity controls
│   │   ├── PriceSummary.js        # Order summary component
│   │   └── EmptyState.js          # Empty state component
│   └── screens/
│       ├── ProductListScreen.js   # Product browsing with search
│       ├── ProductDetailScreen.js # Product details view
│       └── CartScreen.js          # Shopping cart management
```

## Architecture

### State Management
- **Context API** for global cart state
- **AsyncStorage** for cart persistence
- Custom hooks for business logic separation

### Component Design
- **Atomic components** for reusability
- **Separation of concerns** (UI vs Logic)
- **Responsive layouts** with flexbox

### Data Flow
1. Products fetched from FakeStore API
2. Cart state managed via Context API
3. Cart persisted to AsyncStorage
4. Real-time updates across all screens

## API

Using **FakeStore API** (https://fakestoreapi.com)
- GET `/products` - Fetch all products
- GET `/products/:id` - Fetch single product

## How to Run

### On Expo Snack
1. Copy all files to Expo Snack
2. The app will automatically run in the preview

### Locally
```bash
npm install
npm start
```

## Key Features Explained

### Search Functionality
- Real-time filtering by product title and category
- Clear button to reset search
- Case-insensitive search

### Cart Management
- Add/remove items
- Update quantities with +/- buttons
- Auto-remove when quantity reaches 0
- Persistent storage across app restarts
- Real-time total calculations

### Pagination
- FlatList with `onEndReached` support
- Pull-to-refresh functionality
- Loading indicators

### UI/UX
- Material Design inspired color scheme
- Smooth animations and transitions
- Loading states for better UX
- Error handling with user-friendly messages
- Empty states for better guidance

## Technologies Used

- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **Context API** - State management
- **AsyncStorage** - Local storage
- **FakeStore API** - Product data
- **Expo Vector Icons** - Icon library

## Future Enhancements

Potential additions:
- Wishlist/Favorites feature
- Product categories filter
- Sort options (price, rating, name)
- User authentication
- Order history
- Payment integration
- Product reviews
- Image gallery for products
- Gemini AI for product recommendations
- Map integration for store locations
- Image picker for user profile

## Screenshots

The app includes:
- Clean product grid layout
- Detailed product views
- Interactive cart with quantity controls
- Order summary with tax and shipping
- Search with instant results
- Loading and empty states

---

Built with ❤️ for Assignment 2 - E-Commerce Product App
