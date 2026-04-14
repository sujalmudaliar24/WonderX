import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import UserDetailScreen from '../screens/UserDetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ colors }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.headerBg,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 17,
        },
        headerShadowVisible: false,
        headerBackTitleVisible: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}>
      <Stack.Screen
        name="Home"
        options={{
          title: ' WonderX',
          headerLargeTitle: true,
          headerLargeTitleStyle: {
            fontWeight: '800',
            color: colors.text,
          },
          headerStyle: {
            backgroundColor: colors.headerBg,
          },
          headerTitleStyle: {
            color: colors.text,
            fontWeight: '700',
          },
        }}>
        {props => <HomeScreen {...props} colors={colors} />}
      </Stack.Screen>

      <Stack.Screen
        name="UserDetail"
        options={{
          title: 'User Profile',
          headerBackTitle: 'Back',
          headerStyle: {
            backgroundColor: colors.headerBg,
          },
          headerTitleStyle: {
            color: colors.text,
            fontWeight: '700',
          },
        }}>
        {props => <UserDetailScreen {...props} colors={colors} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
