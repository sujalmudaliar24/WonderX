import { StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import { enableScreens } from 'react-native-screens'
import 'react-native-gesture-handler'
import React from 'react'
import { UserProvider } from './src/context/userContext'
import AppNavigator from './src/navigation/AppNavigator'

// Enable react-native-screens for better performance
enableScreens();

const colorScheme = {
  primary: '#4F6EF7',
  secondary: '#fff',
  background: '#fff',
  headerBg: '#fff',
  searchBg: '#f5f5f5',
  border: '#e0e0e0',
  text: '#000',
  textMuted: '#999',
  card: '#fff',
  surface: '#f9f9f9',
  surfaceVariant: '#f0f0f5',
  primaryLight: '#EFF6FF',
  textSecondary: '#666',
  shadow: '#000',
  skeleton: '#E8E8E8',
  skeletonHighlight: '#F0F0F0',
  statusBar: 'dark-content',
};

function App() {
  return (
    <NavigationContainer>
      <UserProvider>
        <AppNavigator colors={colorScheme} />
      </UserProvider>
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colorScheme.background,
  },
})