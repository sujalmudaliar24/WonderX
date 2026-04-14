# 🚀 WonderX - User Directory App

![WonderX Logo Placeholder](https://via.placeholder.com/400x200/4F6EF7/FFFFFF?text=WonderX)  
**Search, discover, and connect with users in a sleek mobile experience.**

WonderX is a beautiful React Native app that lets you browse a list of users, search by name, and dive into detailed profiles. Tap a user card to see their full info – company, address, contact details – and even **call, email, or visit their website** right from the app. It's built with smooth animations, loading skeletons, error handling, and pull-to-refresh. Perfect demo for modern RN state management and navigation!

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) mock API for users (fake but realistic data).

## ✨ Features
- 📱 **Native Stack Navigation**: Home list → User detail with custom headers.
- 🔍 **Real-time Search**: Filter users by name (client-side, instant).
- 💳 **Interactive Cards**: Press to navigate, avatar colors from name hash, compact info rows.
- ⚡ **Loading States**: Skeleton cards shimmer while fetching.
- 🔄 **Pull-to-Refresh**: Swipe down to reload users.
- 📞 **Contact Actions**: Open phone/email/website natively (tel:, mailto:, https).
- 🚨 **Error Handling**: Retry button on API fails.
- 🎨 **Theming**: Colors passed as props (light theme ready; dark in theme/index.js).
- 📐 **Responsive**: Safe areas, keyboard handling, scroll indicators off for clean look.

## 📱 Screenshots
(Add your own here!)

**Home Screen**  
![Home](screenshots/home.png) *Search bar, user cards, count*

**User Detail**  
![Detail](screenshots/detail.png) *Hero avatar, info fields, action buttons*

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
- **Props**: `colors` object passed everywhere for theming (e.g., `{primary: '#4F6EF7'}`).

## 💻 Code Walkthrough (Human-Friendly)
Let's break down the magic!

### 1. **App.tsx** - The Entry Point
Hardcoded light theme colors (blue vibes), wraps everything in `UserProvider` & `NavigationContainer`. Enables screens for perf boost.
```jsx
// Key snippet
<UserProvider>
  <AppNavigator colors={colorScheme} />
</UserProvider>
```
Colors like `primary`, `background`, `text` flow to all screens/components.

### 2. **src/context/userContext.jsx** - The Brain 🧠
Global state with `useReducer` (like mini-Redux). Actions: fetch, search, select user.
- `fetchUsers()`: Hits API (`process.env.API_URL`), handles load/error/success.
- `setSearch(query)`: Filters `users[]` by name lowercase.
- `useUsers()` hook for anywhere.

Example reducer case:
```jsx
case ActionTypes.SET_SEARCH: {
  const query = action.payload.toLowerCase().trim();
  const filtered = query ? state.users.filter(u => u.name.toLowerCase().includes(query)) : state.users;
  // ...
}
```
**Pro**: Centralized, performant (useCallback everywhere).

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

## 🤝 Contributing
Fork, PRs welcome! Lint: `npm run lint`. Test: `npm test`.

## 📄 License
MIT - © WonderX Team

**Built with ❤️ using React Native. Star if useful! ⭐**

---

*Future: PWA support, offline, real-time search debounce.*

