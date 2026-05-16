import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import sneakersService from "../../services/sneakersService";

// ASYNC ОПЕРАЦИИ (createAsyncThunk)
export const fetchSneakers = createAsyncThunk(
  "sneakers/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await sneakersService.getAll();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchSneakerById = createAsyncThunk(
  "sneakers/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      return await sneakersService.getById(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addSneaker = createAsyncThunk(
  "sneakers/add",
  async (sneaker, { rejectWithValue }) => {
    try {
      return await sneakersService.create(sneaker);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteSneaker = createAsyncThunk(
  "sneakers/delete",
  async (id, { rejectWithValue }) => {
    try {
      return await sneakersService.delete(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const sneakersSlice = createSlice({
  name: "sneakers",
  initialState: {
    items: [],
    selectedItem: null,
    loading: false,
    error: null,
    searchQuery: "",
    selectedBrand: "All",
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedBrand: (state, action) => {
      state.selectedBrand = action.payload;
    },
    clearSelected: (state) => {
      state.selectedItem = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchAll
      .addCase(fetchSneakers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSneakers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchSneakers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // fetchById
      .addCase(fetchSneakerById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSneakerById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedItem = action.payload;
      })
      .addCase(fetchSneakerById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // addSneaker
      .addCase(addSneaker.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // deleteSneaker
      .addCase(deleteSneaker.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export const { setSearchQuery, setSelectedBrand, clearSelected } = sneakersSlice.actions;
export default sneakersSlice.reducer;