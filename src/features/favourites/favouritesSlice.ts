import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Article } from '../../api/types';

const FAVOURITES_STORAGE_KEY = '@orbit_favourites_list';

interface FavouritesState {
  items: Article[];
  isLoading: boolean;
}

const initialState: FavouritesState = {
  items: [],
  isLoading: false,
};

// Async thunk to load persisted favourites on startup
export const loadFavourites = createAsyncThunk(
  'favourites/loadFavourites',
  async () => {
    try {
      const stored = await AsyncStorage.getItem(FAVOURITES_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as Article[];
      }
    } catch (e) {
      console.error('Failed to load favourites from storage:', e);
    }
    return [];
  }
);

export const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<Article>) => {
      const existsIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (existsIndex >= 0) {
        state.items.splice(existsIndex, 1);
      } else {
        state.items.unshift(action.payload);
      }
      AsyncStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(state.items)).catch(() => {});
    },
    removeFavourite: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      AsyncStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(state.items)).catch(() => {});
    },
    clearAllFavourites: state => {
      state.items = [];
      AsyncStorage.removeItem(FAVOURITES_STORAGE_KEY).catch(() => {});
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFavourites.pending, state => {
        state.isLoading = true;
      })
      .addCase(loadFavourites.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
      })
      .addCase(loadFavourites.rejected, state => {
        state.isLoading = false;
      });
  },
});

export const { toggleFavourite, removeFavourite, clearAllFavourites } =
  favouritesSlice.actions;

export const selectAllFavourites = (state: { favourites: FavouritesState }) =>
  state.favourites.items;

export const selectIsFavourite =
  (articleId: number) => (state: { favourites: FavouritesState }) =>
    state.favourites.items.some(item => item.id === articleId);

export default favouritesSlice.reducer;
