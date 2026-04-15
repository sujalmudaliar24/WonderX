# 🚀 WonderX - User Directory App

![WonderX Logo Placeholder](https://via.placeholder.com/400x200/4F6EF7/FFFFFF?text=WonderX)  
**A simple app for browsing user information.**

WonderX displays user information in a clean, easy-to-use mobile app. Browse a list of users, search by name, and view their details like company and address. It includes smooth loading, error handling, and easy refresh – perfect for exploring user profiles!

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) mock API for users (fake but realistic data).

## ✨ Features
-  **Native Stack Navigation**: Home list → User detail with custom headers.
-  **Real-time Search**: Filter users by name (client-side, instant).
- **User Cards**: Tap to view details, with fun colored avatars and key information.
-  **Loading States**: Skeleton cards shimmer while fetching.
-  **Pull-to-Refresh**: Swipe down to reload users.

-  **Error Handling**: Retry button on API fails.
-  **Theming**: Colors passed as props (light theme ready; dark in theme/index.js).
-  **Responsive**: Safe areas, keyboard handling, scroll indicators off for clean look.

##  Screenshots
(Add your own here!)

**Home Screen**  
![Home](screenshots/home.png) *Search bar, user cards, count*

**User Detail**  
![Detail](screenshots/detail.png) *User profile displaying name, company, address, and more info*

**Loading/Error**  
![Loading](screenshots/loading.png) ![Error](screenshots/error.png)

## 🛠 Quick Start
1. **Clone & Install**:
   ```
   git clone <repo>
   cd WonderX
   npm install
   ```

2. **API Setup** (optional, uses mock fallback):
   - Copy `.env.example` to `.env`:
     ```
     API_URL=https://jsonplaceholder.typicode.com/users
     ```
   - `.env` is gitignored for security!

3. **Run on Android**:
   ```
   npx react-native run-android
   ```

4. **Run on iOS** (macOS only):
   ```
   npx pod-install ios
   npx react-native run-ios
   ```

**Pro Tip**: For .env support, add `react-native-dotenv` & configure babel.config.js.

## 🏗 Architecture Overview
```
App.tsx (Root)
├── NavigationContainer
    └── UserProvider (Global Context)
        └── AppNavigator (Stack)
            ├── HomeScreen (List + Search)
            └── UserDetailScreen (Profile)
```
- **Data Flow**: Context fetches → state updates → screens re-render filtered list.
- **Props**: `colors` object passed everywhere for theming (e.g., `{primary: '#ffdd00'}`).

## 💻 Code Walkthrough (Human-Friendly)
Let's break down the magic!

### 1. **App.tsx** - Main Setup
Sets up the app with user data sharing and navigation. Uses light theme colors throughout for a consistent look.

### 2. **src/context/userContext.jsx** - User Data
Uses React Context API with a reducer to manage and display user information (not Redux). Fetches data, handles search filtering, and selects users for detail views.

### 3. **src/navigation/AppNavigator.jsx** - Routing
Simple Stack: Home (large title) → Detail.
Custom headers: no shadows, slide anim, content bg matches theme.

### 4. **src/screens/HomeScreen.jsx** - The List Party
`FlatList` w/ `SearchBar` header, `UserCard` items. 
- Mount: `fetchUsers()`.
- Loading: Fake `SkeletonCard` list (shimmer via Animated.loop).
- Empty: `EmptyState` (smart msg: \"No users found for 'query'\").
- Refresh: `RefreshControl`.
- Press: `setSelectedUser(user)` then `navigate('UserDetail')`.

### 5. **src/screens/UserDetailScreen.jsx** - Deep Dive
Animated fade-in hero section. Avatar initials/hash color, InputField list (email/phone/etc), buttons for actions.
```jsx
const handleCall = () => Linking.openURL(`tel:${user.phone}`);
```

### 6. **Components** - Reusable Polish
- **UserCard**: Touchable w/ avatar, badge `@username`, 3 InfoRows.
- **SearchBar**: Icon + TextInput (clear on edit).
- **SkeletonCard**: Pulsing shimmer (Animated.loop).
- **ErrorView/EmptyState**: User-friendly messages.

### 7. **src/theme/index.js** - Future-Proof
Light/Dark themes ready (e.g., Dark: primary #6B8AFF). Swap in App.tsx!

## 🔧 Customization
- **Real API**: Update `.env` (e.g., your backend `/api/users`).
- **Dark Mode**: Use `useColorScheme()` + toggle LightTheme/DarkTheme.
- **Auth**: Add login screen to Navigator.
- **Persist**: AsyncStorage + useSWR for caching.

## 📦 Dependencies
| Package | Purpose |
|---------|---------|
| @react-navigation/native-stack | Routing |
| react-native-vector-icons | Icons (MaterialIcons) |
| react-native-screens/gesture-handler | Perf/navigation |

Full `package.json`.

##  Contributing
Fork, PRs welcome! Lint: `npm run lint`. Test: `npm test`.





---



