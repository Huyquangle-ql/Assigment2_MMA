# Expo Snack Setup Guide

## Quick Start on Expo Snack

1. **Go to Expo Snack**: https://snack.expo.dev/

2. **Create a New Snack**

3. **Update package.json** first with these dependencies:
```json
{
  "dependencies": {
    "expo": "~50.0.0",
    "expo-status-bar": "~1.11.1",
    "react": "18.2.0",
    "react-native": "0.73.0",
    "@react-navigation/native": "^6.1.9",
    "@react-navigation/native-stack": "^6.9.17",
    "@react-navigation/bottom-tabs": "^6.5.11",
    "react-native-screens": "~3.29.0",
    "react-native-safe-area-context": "4.8.2",
    "@expo/vector-icons": "^14.0.0",
    "expo-image": "~1.10.1",
    "@react-native-async-storage/async-storage": "1.21.0"
  }
}
```

4. **Create the folder structure** in Snack:
   - Create `src` folder
   - Create `src/context` folder
   - Create `src/hooks` folder
   - Create `src/components` folder
   - Create `src/screens` folder

5. **Copy files in this order**:
   
   **Step 1: Context & Hooks**
   - `src/context/CartContext.js`
   - `src/hooks/useProducts.js`
   
   **Step 2: Components**
   - `src/components/EmptyState.js`
   - `src/components/ProductCard.js`
   - `src/components/CartItem.js`
   - `src/components/PriceSummary.js`
   
   **Step 3: Screens**
   - `src/screens/ProductListScreen.js`
   - `src/screens/ProductDetailScreen.js`
   - `src/screens/CartScreen.js`
   
   **Step 4: Main App**
   - `App.js` (replace the default one)

6. **Wait for dependencies to install** (Snack will do this automatically)

7. **Run the app** - Click the "Run" button or scan QR code with Expo Go app

## File Structure in Snack

```
My Snack/
├── App.js
├── package.json
└── src/
    ├── context/
    │   └── CartContext.js
    ├── hooks/
    │   └── useProducts.js
    ├── components/
    │   ├── ProductCard.js
    │   ├── CartItem.js
    │   ├── PriceSummary.js
    │   └── EmptyState.js
    └── screens/
        ├── ProductListScreen.js
        ├── ProductDetailScreen.js
        └── CartScreen.js
```

## Testing the App

### Features to Test:

1. **Product List**
   - Scroll through products
   - Use search bar to filter
   - Pull down to refresh
   - Click on a product card

2. **Product Details**
   - View product information
   - Add to cart
   - See "Added to Cart" confirmation

3. **Cart**
   - View cart items
   - Increase/decrease quantity
   - Remove items
   - See real-time total updates
   - Proceed to checkout
   - Clear all items

4. **Navigation**
   - Switch between Products and Cart tabs
   - See cart badge with item count
   - Navigate back from product details

5. **Persistence**
   - Add items to cart
   - Close and reopen the app
   - Cart items should persist

## Troubleshooting

### If you see errors:

1. **"Cannot find module"**
   - Make sure all files are in the correct folders
   - Check that folder names match exactly (case-sensitive)

2. **"undefined is not an object"**
   - Ensure CartContext.js is created before screens
   - Check that imports are correct

3. **Dependencies not loading**
   - Wait for Snack to finish installing
   - Try refreshing the page
   - Check package.json syntax

4. **App not rendering**
   - Check browser console for errors
   - Make sure App.js is the entry point
   - Verify all imports are correct

## Alternative: Direct Snack Link

You can also create a Snack and share the link. Here's what to include:

**Snack Name**: E-Commerce Product App
**Description**: Full-featured e-commerce app with cart management and search

## Notes

- The app uses FakeStore API (no API key required)
- Cart data persists using AsyncStorage
- Works on iOS, Android, and Web
- Optimized for mobile devices
- All images load from external URLs

## Support

If you encounter issues:
1. Check that all files are copied correctly
2. Verify folder structure matches exactly
3. Ensure package.json has all dependencies
4. Try creating a fresh Snack and copying again

---

Enjoy building your E-Commerce app! 🚀
