# 🛍️ E-Commerce Product App

A full-featured React Native e-commerce application with product browsing, search, cart management, and persistent storage.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🚀 Quick Start

### Try it on Expo Snack
👉 **[Open in Expo Snack](https://snack.expo.dev/)** - Copy the code and run instantly!

### Run Locally
```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project
cd "New folder"

# Install dependencies
npm install

# Start the app
npm start
```

## ✨ Features

### 📱 Core Features
- ✅ Product browsing with real-time API data
- ✅ Search functionality (filter by name/category)
- ✅ Product detail view with full information
- ✅ Shopping cart management (add/remove/update)
- ✅ Real-time price calculations
- ✅ Persistent cart storage (AsyncStorage)
- ✅ Pagination support with FlatList
- ✅ Pull-to-refresh functionality

### 🎨 UI/UX
- ✅ Material Design inspired interface
- ✅ Smooth animations and transitions
- ✅ Loading, error, and empty states
- ✅ Responsive layout
- ✅ Cart badge with item count
- ✅ Professional color scheme

### 🛒 Shopping Cart
- ✅ Add/remove items
- ✅ Quantity controls (+/-)
- ✅ Real-time total updates
- ✅ Tax calculation (10%)
- ✅ Shipping calculation (free over $50)
- ✅ Checkout flow
- ✅ Cart persistence across app restarts

## 📸 Screenshots

### Product List
- Browse products with search
- Quick add to cart
- Pull-to-refresh

### Product Details
- Full product information
- Large images
- Add to cart with feedback

### Shopping Cart
- Manage quantities
- Real-time price updates
- Checkout flow

## 🏗️ Architecture

### Tech Stack
- **Framework**: React Native + Expo
- **Navigation**: React Navigation v6
- **State Management**: Context API
- **Storage**: AsyncStorage
- **API**: FakeStore API
- **Icons**: Expo Vector Icons

### Project Structure
```
src/
├── context/
│   └── CartContext.js          # Global cart state
├── hooks/
│   └── useProducts.js          # Product fetching logic
├── components/
│   ├── ProductCard.js          # Product display
│   ├── CartItem.js             # Cart item component
│   ├── PriceSummary.js         # Order summary
│   └── EmptyState.js           # Empty states
└── screens/
    ├── ProductListScreen.js    # Product browsing
    ├── ProductDetailScreen.js  # Product details
    └── CartScreen.js           # Shopping cart
```

## 📦 Dependencies

```json
{
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/native-stack": "^6.9.17",
  "@react-navigation/bottom-tabs": "^6.5.11",
  "@react-native-async-storage/async-storage": "1.21.0",
  "expo": "~50.0.0",
  "react-native": "0.73.0"
}
```

## 🎯 Key Features Explained

### Custom Hooks
- **useCart**: Cart state management with persistence
- **useProducts**: Product fetching with search and pagination
- **useProductDetail**: Single product fetching

### Context API
- Global cart state accessible throughout the app
- Automatic persistence to AsyncStorage
- Real-time updates across all screens

### Atomic Components
- Reusable, self-contained components
- Consistent styling
- Easy to maintain and test

## 📱 Supported Platforms

- ✅ iOS (iPhone/iPad)
- ✅ Android (Phone/Tablet)
- ✅ Web (Browser)

## 🚀 Deployment

### Expo Snack
1. Go to [Expo Snack](https://snack.expo.dev/)
2. Copy all files maintaining folder structure
3. Update package.json with dependencies
4. Run the app

See `DEPLOYMENT_GUIDE.md` for detailed instructions.

### Build for Production
```bash
# Build for Android
expo build:android

# Build for iOS
expo build:ios
```

## 📖 Documentation

- **START_HERE.md** - Quick start guide
- **SNACK_SETUP.md** - Expo Snack deployment
- **FEATURES.md** - Complete feature list
- **DEPLOYMENT_GUIDE.md** - Deployment instructions
- **FILE_STRUCTURE.txt** - Architecture diagrams

## 🧪 Testing

### Manual Testing
1. Browse products
2. Search for items
3. View product details
4. Add items to cart
5. Adjust quantities
6. Complete checkout
7. Verify cart persistence

### Test Checklist
- [ ] Products load from API
- [ ] Search filters correctly
- [ ] Navigation works
- [ ] Cart updates in real-time
- [ ] Data persists after restart
- [ ] No console errors

## 🎓 Learning Outcomes

This project demonstrates:
- React Native fundamentals
- State management with Context API
- Custom hooks creation
- API integration
- Navigation patterns
- FlatList optimization
- Persistent storage
- Component architecture
- Error handling
- UX best practices

## 📊 Project Stats

- **Lines of Code**: ~1,500+
- **Components**: 4 atomic components
- **Screens**: 3 main screens
- **Custom Hooks**: 3
- **API Endpoints**: 2
- **Dependencies**: 11

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built for Assignment 2 - E-Commerce Product App

## 🙏 Acknowledgments

- [FakeStore API](https://fakestoreapi.com/) for product data
- [Expo](https://expo.dev/) for the development platform
- [React Navigation](https://reactnavigation.org/) for navigation

## 📞 Support

For setup help, refer to:
- `SNACK_SETUP.md` - Detailed setup instructions
- `DEPLOYMENT_GUIDE.md` - Deployment guide
- `FEATURES.md` - Feature documentation

---

**Status**: ✅ Production Ready
**Version**: 1.0.0
**Last Updated**: 2025

Built with ❤️ using React Native and Expo
