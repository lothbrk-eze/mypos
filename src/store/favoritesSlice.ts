import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FavoriteItem = {
  id: number | string;
  name: string;
  imageUrl?: string;
};

export type FavoritesState = {
  items: Record<string, FavoriteItem>;
};

const initialState: FavoritesState = {
  items: {},
};

type TogglePayload = {
  id: number | string;
  name: string;
  imageUrl?: string;
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<TogglePayload>) => {
      const key = String(action.payload.id);
      if (state.items[key]) {
        delete state.items[key];
      } else {
        state.items[key] = action.payload;
      }
    },
    removeFavorite: (state, action: PayloadAction<{ id: number | string }>) => {
      const key = String(action.payload.id);
      delete state.items[key];
    },
    clearFavorites: (state) => {
      state.items = {};
    },
  },
});

export const { toggleFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;


