import { StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import { enableScreens } from 'react-native-screens'
import React from 'react'
import { UserProvider } from './src/context/userContext'
import { ThemeProvider, useTheme } from './src/context/themeContext'
import AppNavigator from './src/navigation/AppNavigator'

// Enable react-native-screens for better performance
enableScreens();

function AppContent() {
  const { theme } = useTheme();
  return (
    <NavigationContainer>
      <UserProvider>
        <AppNavigator colors={theme.colors} />
      </UserProvider>
    </NavigationContainer>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
})