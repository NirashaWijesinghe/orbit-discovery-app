import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import themeReducer from '../features/theme/themeSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import { spaceflightApi } from '../api/apiSlice';
import { authApi } from '../api/authApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    favourites: favouritesReducer,
    [spaceflightApi.reducerPath]: spaceflightApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(spaceflightApi.middleware, authApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
