import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/rooms';

export const fetchRooms = createAsyncThunk('rooms/fetchRooms', async () => {
    const response = await axios.get(API_URL);
    return response.data;
});

const roomSlice = createSlice({
    name: 'rooms',
    initialState: {
        items: [],
        filteredItems: [],
        loading: false,
        error: null,
    },
    reducers: {
        sortRooms: (state, action) => {
            const sortBy = action.payload;
            if (sortBy === 'priceLowHigh') {
                state.filteredItems.sort((a, b) => a.price - b.price);
            } else if (sortBy === 'priceHighLow') {
                state.filteredItems.sort((a, b) => b.price - a.price);
            } else if (sortBy === 'type') {
                state.filteredItems.sort((a, b) => a.type.localeCompare(b.type));
            } else if (sortBy === 'availability') {
                state.filteredItems.sort((a, b) => (a.available === b.available) ? 0 : a.available ? -1 : 1);
            }
        },
        filterRooms: (state, action) => {
            const { type, availability, feature } = action.payload;
            state.filteredItems = state.items.filter(room => {
                const matchesType = type === 'All' || room.type === type;
                const matchesAvailability = availability === 'All' ||
                    (availability === 'Available' ? room.available : !room.available);
                const matchesFeature = !feature || room.features.includes(feature);
                return matchesType && matchesAvailability && matchesFeature;
            });
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRooms.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchRooms.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
                state.filteredItems = action.payload;
            })
            .addCase(fetchRooms.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { sortRooms, filterRooms } = roomSlice.actions;
export default roomSlice.reducer;
