import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import { useTheme } from '../context/themeContext';

const Stack = createNativeStackNavigator();

function HeaderRight() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={{ paddingHorizontal: 16, paddingVertical: 8 }}
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <View
        style={{
          width: 36,
          height: 20,
          borderRadius: 10,
          backgroundColor: isDark ? '#6B8AFF' : '#E4E8F4',
          justifyContent: 'center',
          paddingHorizontal: 2,
        }}
      >
        <View
          style={{
            width: 16,
            height: 16,
            borderRadius: 8,
            backgroundColor: isDark ? '#F0F2FF' : '#FFFFFF',
            alignSelf: isDark ? 'flex-end' : 'flex-start',
          }}
        />
      </View>
    </TouchableOpacity>
  );
}

export default function AppNavigator({ colors }) {
  const { theme } = useTheme();
  const activeColors = colors || theme.colors;
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: activeColors.headerBg,
        },
        headerTintColor: activeColors.text,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 17,
        },
        headerShadowVisible: false,
        headerBackTitleVisible: false,
        contentStyle: { backgroundColor: activeColors.background },
        animation: 'slide_from_right',
      }}>
      <Stack.Screen
        name="Home"
        options={{
          title: ' WonderX',
          headerRight: () => <HeaderRight />,
          headerLargeTitle: true,
          headerLargeTitleStyle: {
            fontWeight: '800',
            color: activeColors.text,
          },
          headerStyle: {
            backgroundColor: activeColors.headerBg,
          },
          headerTitleStyle: {
            color: activeColors.text,
            fontWeight: '700',
          },
        }}>
        {props => <HomeScreen {...props} colors={activeColors} />}
      </Stack.Screen>

      <Stack.Screen
        name="UserDetail"
        options={{
          title: 'User Profile',
          headerBackTitle: 'Back',
          headerStyle: {
            backgroundColor: activeColors.headerBg,
          },
          headerTitleStyle: {
            color: activeColors.text,
            fontWeight: '700',
          },
        }}>
        {props => <UserDetailScreen {...props} colors={activeColors} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
