import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/reservations';

export const fetchReservations = createAsyncThunk('reservations/fetchReservations', async () => {
    const response = await axios.get(API_URL);
    return response.data;
});

export const addReservation = createAsyncThunk('reservations/addReservation', async (reservationData) => {
    const response = await axios.post(API_URL, reservationData);
   
    return response.data;
});

export const updateReservation = createAsyncThunk('reservations/updateReservation', async ({ id, reservationData }) => {
    const response = await axios.put(`${API_URL}/${id}`, reservationData);
    return response.data;
});

export const cancelReservation = createAsyncThunk('reservations/cancelReservation', async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
});

const reservationSlice = createSlice({
    name: 'reservations',
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchReservations.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchReservations.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchReservations.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addReservation.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(updateReservation.fulfilled, (state, action) => {
                const index = state.items.findIndex(item => item.id === action.payload.id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
            })
            .addCase(cancelReservation.fulfilled, (state, action) => {
                state.items = state.items.filter(item => item.id !== action.payload);
            });
    },
});

export default reservationSlice.reducer;
