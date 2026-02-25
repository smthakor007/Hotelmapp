import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addReservation } from '../redux/reducers/reservationReducer';
import { fetchRooms } from '../redux/reducers/roomReducer';

const ReservationForm = () => {
    const [searchParams] = useSearchParams();
    const roomIdFromUrl = searchParams.get('roomId');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { items: rooms } = useSelector((state) => state.rooms);
    const { user } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        roomId: roomIdFromUrl || '',
        guestName: user ? user.username : '',
        checkIn: '',
        checkOut: '',
        guests: 1
    });

    useEffect(() => {
        if (rooms.length === 0) {
            dispatch(fetchRooms());
        }
    }, [dispatch, rooms.length]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const selectedRoom = rooms.find(r => r.id === formData.roomId);
        const reservationData = {
            ...formData,
            roomName: selectedRoom ? selectedRoom.name : 'Unknown Room',
            status: 'Confirmed',
            totalPrice: selectedRoom ? selectedRoom.price : 0,
            createdAt: new Date().toISOString()
        };

        dispatch(addReservation(reservationData)).then(() => {
            navigate('/reservations');
        });
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white py-3">
                            <h4 className="mb-0 fw-bold text-center">Make a Reservation</h4>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Select Room</label>
                                    <select
                                        name="roomId"
                                        className="form-select"
                                        value={formData.roomId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose a room...</option>
                                        {rooms.filter(r => r.available || r.id === roomIdFromUrl).map(room => (
                                            <option key={room.id} value={room.id}>
                                                {room.name} (${room.price}/night)
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Guest Name</label>
                                    <input
                                        type="text"
                                        name="guestName"
                                        className="form-control"
                                        value={formData.guestName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Check-in Date</label>
                                        <input
                                            type="date"
                                            name="checkIn"
                                            className="form-control"
                                            value={formData.checkIn}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Check-out Date</label>
                                        <input
                                            type="date"
                                            name="checkOut"
                                            className="form-control"
                                            value={formData.checkOut}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label">Number of Guests</label>
                                    <input
                                        type="number"
                                        name="guests"
                                        className="form-control"
                                        min="1"
                                        max="5"
                                        value={formData.guests}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-bold">
                                    Confirm Reservation
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReservationForm;
