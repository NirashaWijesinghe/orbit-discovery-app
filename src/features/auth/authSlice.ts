import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { AuthUser } from '../../api/types';
import { keychainService } from '../../services/keychainService';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const USER_STORAGE_KEY = '@orbit_current_user';

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

// Async thunk to restore session on app launch
export const restoreSession = createAsyncThunk('auth/restoreSession', async () => {
  try {
    const creds = await keychainService.getAuthToken();
    if (creds && creds.token) {
      const storedUserJson = await AsyncStorage.getItem(USER_STORAGE_KEY);
      const user: AuthUser = storedUserJson
        ? JSON.parse(storedUserJson)
        : {
            id: 1,
            username: creds.username,
            firstName: creds.username,
            lastName: '',
            email: '',
          };
      return { token: creds.token, user };
    }
  } catch (err) {
    console.error('Failed to restore session:', err);
  }
  return null;
});

// Async thunk to handle logout securely
export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await keychainService.clearAuthToken();
  await AsyncStorage.removeItem(USER_STORAGE_KEY);
  return true;
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.isLoading = false;

      // Save token securely in OS Keychain/Keystore (AsyncStorage is NOT used for token)
      keychainService.saveAuthToken(action.payload.token, action.payload.user.username);
      // Save non-sensitive profile info for offline greeting
      AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(action.payload.user)).catch(() => {});
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreSession.pending, state => {
        state.isLoading = true;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.token = action.payload.token;
          state.user = action.payload.user;
          state.isAuthenticated = true;
        } else {
          state.isAuthenticated = false;
        }
      })
      .addCase(restoreSession.rejected, state => {
        state.isLoading = false;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.isLoading = false;
      });
  },
});

export const { setCredentials } = authSlice.actions;

export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user;
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated;
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.isLoading;

export default authSlice.reducer;
