import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface Anime {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  synopsis: string;
  rating: string;
}

interface FetchParams {
  query: string;
  page: number;
  sortOption?: string;
  genres?: string;
  type?: string;
  rating?: string;
  season?: string;
  signal?: AbortSignal; // For request cancellation
}

interface AnimeState {
  searchResults: Anime[];
  loading: boolean;
  totalPages: number;
  query: string;
  page: number;
  sortOption: string;
  selectedGenres: number[];
  selectedType: string;
  selectedRating: string;
  selectedSeason: string;
}

const initialState: AnimeState = {
  searchResults: [],
  loading: false,
  totalPages: 1,
  query: "",
  page: 1,
  sortOption: "title",
  selectedGenres: [],
  selectedType: "",
  selectedRating: "",
  selectedSeason: "",
};

// Async thunk with AbortController support
export const fetchAnime = createAsyncThunk(
  "anime/fetchAnime",
  async (params: FetchParams) => {
    const res = await axios.get("https://api.jikan.moe/v4/anime", {
      params: {
        q: params.query,
        page: params.page,
        order_by: params.sortOption,
        sort: "desc",
        genres: params.genres,
        type: params.type,
        rating: params.rating,
        season: params.season,
      },
      signal: params.signal, // attach signal for cancellation
    });
    return {
      data: res.data.data,
      totalPages: res.data.pagination.last_visible_page || 1,
    };
  }
);

const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setSortOption(state, action: PayloadAction<string>) {
      state.sortOption = action.payload;
      state.page = 1;
    },
    setGenres(state, action: PayloadAction<number[]>) {
      state.selectedGenres = action.payload;
      state.page = 1;
    },
    setType(state, action: PayloadAction<string>) {
      state.selectedType = action.payload;
      state.page = 1;
    },
    setRating(state, action: PayloadAction<string>) {
      state.selectedRating = action.payload;
      state.page = 1;
    },
    setSeason(state, action: PayloadAction<string>) {
      state.selectedSeason = action.payload;
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAnime.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      fetchAnime.fulfilled,
      (state, action: PayloadAction<{ data: Anime[]; totalPages: number }>) => {
        state.loading = false;
        state.searchResults = action.payload.data;
        state.totalPages = action.payload.totalPages;
      }
    );
    builder.addCase(fetchAnime.rejected, (state) => {
      state.loading = false;
      state.searchResults = [];
      state.totalPages = 1;
    });
  },
});

export const {
  setQuery,
  setPage,
  setSortOption,
  setGenres,
  setType,
  setRating,
  setSeason,
} = animeSlice.actions;

export default animeSlice.reducer;
