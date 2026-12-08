import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootStackParamList } from './types';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import DetailsScreen from '../features/articles/DetailsScreen';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectIsAuthenticated,
  selectAuthLoading,
  restoreSession,
} from '../features/auth/authSlice';
import { selectThemeColors, setTheme } from '../features/theme/themeSlice';
import { loadFavourites } from '../features/favourites/favouritesSlice';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Deep Linking Configuration for Twist Requirement:
 * - Scheme: orbit://
 * - Deep link: orbit://item/:id
 * - Directly opens DetailsScreen with param { id }
 */
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['orbit://', 'https://orbitapp.com'],
  config: {
    screens: {
      MainTabs: {
        screens: {
          HomeTab: 'home',
          FavouritesTab: 'favourites',
        },
      },
      Details: 'item/:id',
    },
  },
};

export const AppNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isAuthLoading = useAppSelector(selectAuthLoading);
  const colors = useAppSelector(selectThemeColors);

  useEffect(() => {
    // Restore session, dark mode, and favourites from persistent storage on startup
    dispatch(restoreSession());
    dispatch(loadFavourites());

    AsyncStorage.getItem('@orbit_theme_mode')
      .then(storedTheme => {
        if (storedTheme === 'light' || storedTheme === 'dark') {
          dispatch(setTheme(storedTheme));
        }
      })
      .catch(() => {});
  }, [dispatch]);

  if (isAuthLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabNavigator} />
            <Stack.Screen
              name="Details"
              component={DetailsScreen}
              options={{
                headerShown: false,
                presentation: 'card',
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
