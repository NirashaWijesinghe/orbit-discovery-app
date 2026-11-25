import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ColorTokens, lightColors, darkColors } from './theme';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
}

const initialState: ThemeState = {
  mode: 'dark', // Space & Science app looks futuristic in dark mode by default
};

const THEME_STORAGE_KEY = '@orbit_theme_mode';

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: state => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(THEME_STORAGE_KEY, state.mode).catch(() => {});
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      AsyncStorage.setItem(THEME_STORAGE_KEY, state.mode).catch(() => {});
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;

export const selectThemeColors = (state: { theme: ThemeState }): ColorTokens => {
  return state.theme.mode === 'dark' ? darkColors : lightColors;
};

export const selectThemeMode = (state: { theme: ThemeState }): ThemeMode => {
  return state.theme.mode;
};

export default themeSlice.reducer;
