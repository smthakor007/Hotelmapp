import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReservations, cancelReservation, updateReservation } from '../redux/reducers/reservationReducer';

const ReservationList = () => {
    const dispatch = useDispatch();
    const { items: reservations, loading, error } = useSelector((state) => state.reservations);

    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    useEffect(() => {
        dispatch(fetchReservations());
    }, [dispatch]);

    const handleCancel = (id) => {
        if (window.confirm('Are you sure you want to cancel this reservation?')) {
            dispatch(cancelReservation(id));
        }
    };

    const startEdit = (res) => {
        setEditingId(res.id);
        setEditForm(res);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        dispatch(updateReservation({ id: editingId, reservationData: editForm })).then(() => {
            setEditingId(null);
        });
    };

    if (loading) return <div className="text-center my-5"><div className="spinner-border text-primary"></div></div>;
    if (error) return <div className="alert alert-danger m-5">Error: {error}</div>;

    return (
        <div className="container py-5">
            <h2 className="mb-4 fw-bold">My Reservations</h2>
            {reservations.length === 0 ? (
                <div className="alert alert-info py-5 text-center shadow-sm">
                    <h4>No reservations found</h4>
                    <p className="mb-0">You haven't made any bookings yet.</p>
                </div>
            ) : (
                <div className="table-responsive bg-white shadow-sm rounded">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="px-4 py-3">Room</th>
                                <th className="py-3">Guest</th>
                                <th className="py-3">Dates</th>
                                <th className="py-3 text-center">Status</th>
                                <th className="py-3 text-end px-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reservations.map((res) => (
                                <tr key={res.id}>
                                    <td className="px-4">
                                        <div className="fw-bold">{res.roomName}</div>
                                        <small className="text-muted">ID: {res.roomId}</small>
                                    </td>
                                    <td>{res.guestName}</td>
                                    <td>
                                        <div>{res.checkIn} to {res.checkOut}</div>
                                        <small className="text-muted">{res.guests} Guests</small>
                                    </td>
                                    <td className="text-center">
                                        <span className={`badge ${res.status === 'Confirmed' ? 'bg-success' : 'bg-warning'}`}>
                                            {res.status}
                                        </span>
                                    </td>
                                    <td className="text-end px-4">
                                        <button className="btn btn-sm btn-outline-primary me-2 shadow-sm" onClick={() => startEdit(res)}>
                                            <i className="bi bi-pencil me-1"></i> Edit
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger shadow-sm" onClick={() => handleCancel(res.id)}>
                                            <i className="bi bi-trash me-1"></i> Cancel
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

         
            {editingId && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content border-0 shadow-lg">
                            <form onSubmit={handleUpdate}>
                                <div className="modal-header bg-primary text-white">
                                    <h5 className="modal-title">Edit Reservation</h5>
                                    <button type="button" className="btn-close btn-close-white" onClick={() => setEditingId(null)}></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Guest Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={editForm.guestName}
                                            onChange={(e) => setEditForm({ ...editForm, guestName: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="row mb-3">
                                        <div className="col">
                                            <label className="form-label">Check-in</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={editForm.checkIn}
                                                onChange={(e) => setEditForm({ ...editForm, checkIn: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="col">
                                            <label className="form-label">Check-out</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={editForm.checkOut}
                                                onChange={(e) => setEditForm({ ...editForm, checkOut: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Guests</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={editForm.guests}
                                            onChange={(e) => setEditForm({ ...editForm, guests: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary px-4 rounded-pill" onClick={() => setEditingId(null)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary px-4 rounded-pill">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReservationList;
