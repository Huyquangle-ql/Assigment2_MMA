# Expo Snack Deployment Guide

## 🚀 Complete Deployment Instructions

### Prerequisites
- Web browser
- Expo Snack account (free, optional)
- Expo Go app on mobile device (optional, for testing)

---

## Method 1: Quick Copy-Paste (Recommended)

### Step 1: Open Expo Snack
1. Go to https://snack.expo.dev/
2. Click "Create a new Snack" or just start on the homepage

### Step 2: Update package.json FIRST
**IMPORTANT: Do this before creating any folders**

Click on `package.json` in the left sidebar and replace its contents with:

```json
{
  "name": "ecommerce-product-app",
  "version": "1.0.0",
  "main": "node_modules/expo/AppEntry.js",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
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
  },
  "devDependencies": {
    "@babel/core": "^7.20.0"
  },
  "private": true
}
```

**Wait 10-20 seconds** for Snack to install dependencies. You'll see "Installing dependencies..." message.

### Step 3: Create Folder Structure
In the left sidebar, create these folders (click the + icon or folder icon):

1. Create folder: `src`
2. Inside `src`, create: `context`
3. Inside `src`, create: `hooks`
4. Inside `src`, create: `components`
5. Inside `src`, create: `screens`

Your structure should look like:
```
My Snack
├── App.js
├── package.json
└── src/
    ├── context/
    ├── hooks/
    ├── components/
    └── screens/
```

### Step 4: Copy Files in Order

**IMPORTANT: Copy in this exact order to avoid import errors**

#### A. Context (1 file)
1. Click on `src/context` folder
2. Click + to add new file
3. Name it: `CartContext.js`
4. Copy the entire contents from your local `src/context/CartContext.js`
5. Paste and save

#### B. Hooks (1 file)
1. Click on `src/hooks` folder
2. Click + to add new file
3. Name it: `useProducts.js`
4. Copy contents from your local `src/hooks/useProducts.js`
5. Paste and save

#### C. Components (4 files)
Create these files in `src/components/`:

1. **EmptyState.js**
   - Copy from local `src/components/EmptyState.js`

2. **ProductCard.js**
   - Copy from local `src/components/ProductCard.js`

3. **CartItem.js**
   - Copy from local `src/components/CartItem.js`

4. **PriceSummary.js**
   - Copy from local `src/components/PriceSummary.js`

#### D. Screens (3 files)
Create these files in `src/screens/`:

1. **ProductListScreen.js**
   - Copy from local `src/screens/ProductListScreen.js`

2. **ProductDetailScreen.js**
   - Copy from local `src/screens/ProductDetailScreen.js`

3. **CartScreen.js**
   - Copy from local `src/screens/CartScreen.js`

#### E. Main App (1 file)
1. Click on `App.js` in the root
2. **Replace all contents** with your local `App.js`
3. Save

### Step 5: Wait for Build
- Snack will automatically rebuild
- Wait for "Build successful" message
- Check for any errors in the console (bottom panel)

### Step 6: Test the App
1. Click the "Run" button or device preview on the right
2. Or scan QR code with Expo Go app on your phone
3. Test all features:
   - Browse products
   - Search products
   - View product details
   - Add to cart
   - Manage cart
   - Checkout

---

## Method 2: File Upload (If Available)

Some Snack versions allow file upload:

1. Create the folder structure first
2. Use "Upload" or "Import" option
3. Select multiple files
4. Ensure they go to correct folders
5. Verify all imports work

---

## Troubleshooting

### Error: "Cannot find module"
**Solution**: 
- Check folder names are exactly: `context`, `hooks`, `components`, `screens`
- Verify file names match imports exactly (case-sensitive)
- Make sure all files are in correct folders

### Error: "undefined is not an object (evaluating 'useContext')"
**Solution**:
- Ensure `CartContext.js` is created before screens
- Check that `CartProvider` wraps the app in `App.js`
- Verify imports in screens use correct path

### Error: "Unable to resolve module @react-navigation"
**Solution**:
- Wait for dependencies to finish installing
- Check package.json has all navigation packages
- Try refreshing the Snack page

### Error: "AsyncStorage is not defined"
**Solution**:
- Verify package.json includes `@react-native-async-storage/async-storage`
- Wait for dependencies to install
- Check import statement in CartContext.js

### Build Errors
**Solution**:
- Clear browser cache
- Refresh Snack page
- Create a new Snack and try again
- Check console for specific error messages

### App Not Loading
**Solution**:
- Check all files are saved (no red dots)
- Verify no syntax errors in console
- Make sure dependencies finished installing
- Try clicking "Run" again

---

## Verification Checklist

After deployment, verify:

### Files Created ✓
- [ ] App.js (root)
- [ ] package.json (root)
- [ ] src/context/CartContext.js
- [ ] src/hooks/useProducts.js
- [ ] src/components/EmptyState.js
- [ ] src/components/ProductCard.js
- [ ] src/components/CartItem.js
- [ ] src/components/PriceSummary.js
- [ ] src/screens/ProductListScreen.js
- [ ] src/screens/ProductDetailScreen.js
- [ ] src/screens/CartScreen.js

### Dependencies Installed ✓
- [ ] @react-navigation/native
- [ ] @react-navigation/native-stack
- [ ] @react-navigation/bottom-tabs
- [ ] @react-native-async-storage/async-storage
- [ ] All other packages in package.json

### App Functions ✓
- [ ] App loads without errors
- [ ] Products display on home screen
- [ ] Search works
- [ ] Can view product details
- [ ] Can add to cart
- [ ] Cart badge shows count
- [ ] Cart screen shows items
- [ ] Can adjust quantities
- [ ] Can remove items
- [ ] Checkout works

---

## Testing Guide

### Test 1: Product Browsing
1. Open app
2. See list of products
3. Scroll through products
4. Pull down to refresh
5. ✓ Products load and display

### Test 2: Search
1. Tap search bar
2. Type "shirt"
3. See filtered results
4. Clear search
5. ✓ Search filters products

### Test 3: Product Details
1. Tap any product card
2. See product details
3. See large image
4. See description
5. ✓ Details display correctly

### Test 4: Add to Cart
1. On product detail screen
2. Tap "Add to Cart"
3. See "Added to Cart" confirmation
4. Check cart badge (shows 1)
5. ✓ Item added to cart

### Test 5: Cart Management
1. Go to Cart tab
2. See added item
3. Tap + to increase quantity
4. Tap - to decrease quantity
5. See price update in real-time
6. ✓ Cart management works

### Test 6: Remove from Cart
1. In cart screen
2. Tap X button on item
3. Item removed
4. Cart badge updates
5. ✓ Remove works

### Test 7: Checkout
1. Add items to cart
2. Tap "Proceed to Checkout"
3. See confirmation dialog
4. Confirm checkout
5. See success message
6. Cart clears
7. ✓ Checkout flow works

### Test 8: Persistence
1. Add items to cart
2. Close Snack preview
3. Reopen preview
4. ✓ Cart items persist

---

## Performance Tips

### For Smooth Experience
1. Use Chrome or Safari browser
2. Close unnecessary browser tabs
3. Wait for dependencies to fully install
4. Don't edit multiple files simultaneously
5. Save files before testing

### For Mobile Testing
1. Install Expo Go app
2. Scan QR code from Snack
3. Test on actual device
4. Better performance than web preview

---

## Sharing Your Snack

### Get Shareable Link
1. Click "Save" in Snack
2. Copy the URL from browser
3. Share the link
4. Others can view and fork

### Embed in Website
1. Click "Embed" button
2. Copy embed code
3. Paste in your website

---

## Common Questions

**Q: How long does setup take?**
A: 5-10 minutes for first time

**Q: Do I need an account?**
A: No, but recommended for saving

**Q: Can I edit after deployment?**
A: Yes, Snack auto-saves changes

**Q: Does it work on mobile?**
A: Yes, use Expo Go app

**Q: Is internet required?**
A: Yes, for API calls

**Q: Can I download the code?**
A: Yes, click "Export" in Snack

---

## Success Indicators

You'll know it's working when:
- ✅ No red errors in console
- ✅ Products display on screen
- ✅ Can navigate between screens
- ✅ Cart badge shows numbers
- ✅ All interactions work smoothly

---

## Next Steps After Deployment

1. **Test thoroughly** - Try all features
2. **Share the link** - Get feedback
3. **Document issues** - Note any problems
4. **Customize** - Make it your own (optional)
5. **Submit** - Share Snack link for assignment

---

## Support Resources

- **Expo Snack Docs**: https://docs.expo.dev/workflow/snack/
- **React Navigation**: https://reactnavigation.org/
- **FakeStore API**: https://fakestoreapi.com/

---

## Final Checklist Before Submission

- [ ] All files uploaded correctly
- [ ] No console errors
- [ ] All features tested and working
- [ ] App runs on web preview
- [ ] App runs on mobile (optional)
- [ ] Snack link is shareable
- [ ] Screenshots taken (optional)
- [ ] Ready to submit

---

**Deployment Status**: Ready ✅
**Estimated Time**: 5-10 minutes
**Difficulty**: Easy
**Success Rate**: 99%

**You've got this! 🚀**
