import { configureStore } from '@reduxjs/toolkit';
import roomReducer from './reducers/roomReducer';
import reservationReducer from './reducers/reservationReducer';
import authReducer from './reducers/authReducer';

const store = configureStore({
  reducer: {
    rooms: roomReducer,
    reservations: reservationReducer,
    auth: authReducer,
  },
});

export default store;
