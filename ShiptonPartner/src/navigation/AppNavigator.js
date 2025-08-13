import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Import screens
import SplashScreen from '../screens/SplashScreen';
import PhoneVerificationScreen from '../screens/PhoneVerificationScreen';
import OTPVerificationScreen from '../screens/OTPVerificationScreen';
import LanguageSelectionScreen from '../screens/LanguageSelectionScreen';
import TermsConditionsScreen from '../screens/TermsConditionsScreen';
import OwnerDetailsScreen from '../screens/OwnerDetailsScreen';
import VehicleDetailsScreen from '../screens/VehicleDetailsScreen';
import DriverDetailsScreen from '../screens/DriverDetailsScreen';

// Tab screens
import HomeScreen from '../screens/tabs/HomeScreen';
import DocumentsScreen from '../screens/tabs/DocumentsScreen';
import NotificationsScreen from '../screens/tabs/NotificationsScreen';
import EarningsScreen from '../screens/tabs/EarningsScreen';
import CameraScreen from '../screens/tabs/CameraScreen';
import ProfileScreen from '../screens/tabs/ProfileScreen';
import SettingsScreen from '../screens/tabs/SettingsScreen';

import { useTheme } from '../contexts/ThemeContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: theme.fonts.medium,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              break;
            case 'Documents':
              iconName = 'description';
              break;
            case 'Notifications':
              iconName = 'notifications';
              break;
            case 'Earnings':
              iconName = 'attach-money';
              break;
            case 'Camera':
              iconName = 'camera-alt';
              break;
            case 'Profile':
              iconName = 'person';
              break;
            case 'Settings':
              iconName = 'settings';
              break;
            default:
              iconName = 'home';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Documents" component={DocumentsScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Earnings" component={EarningsScreen} />
      <Tab.Screen name="Camera" component={CameraScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="PhoneVerification" component={PhoneVerificationScreen} />
        <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
        <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
        <Stack.Screen name="TermsConditions" component={TermsConditionsScreen} />
        <Stack.Screen name="OwnerDetails" component={OwnerDetailsScreen} />
        <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} />
        <Stack.Screen name="DriverDetails" component={DriverDetailsScreen} />
        <Stack.Screen name="MainTabs" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}