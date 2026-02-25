import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Profile = () => {
    const { user } = useSelector((state) => state.auth);

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="card shadow border-0">
                        <div className="card-body p-5">
                            <div className="text-center mb-4">
                                <div className="mb-3">
                                    <i className="bi bi-person-circle display-1 text-primary"></i>
                                </div>
                                <h2 className="fw-bold mb-1">User Profile</h2>
                                <p className="text-muted">Manage your personal information</p>
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-bold text-muted">Username</label>
                                    <p className="form-control-plaintext fw-semibold">{user?.username}</p>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-bold text-muted">Email</label>
                                    <p className="form-control-plaintext fw-semibold">{user?.email}</p>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-bold text-muted">Role</label>
                                    <p className="form-control-plaintext">
                                        <span className={`badge ${user?.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                                            {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                                        </span>
                                    </p>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-bold text-muted">User ID</label>
                                    <p className="form-control-plaintext text-muted small">{user?.id}</p>
                                </div>
                            </div>

                            <hr className="my-4" />

                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="mb-2">Quick Actions</h5>
                                    <p className="text-muted small mb-0">Manage your bookings and account settings</p>
                                </div>
                                <div>
                                    <Link to="/reservations" className="btn btn-primary me-2">
                                        <i className="bi bi-calendar-check me-1"></i>
                                        My Reservations
                                    </Link>
                                    <Link to="/book" className="btn btn-outline-primary">
                                        <i className="bi bi-plus-circle me-1"></i>
                                        Book Room
                                    </Link>
                                </div>
                            </div>

                            <div className="row mt-4">
                                <div className="col-md-4">
                                    <div className="card bg-light border-0 text-center">
                                        <div className="card-body">
                                            <i className="bi bi-building display-4 text-primary mb-2"></i>
                                            <h6 className="fw-bold">Browse Rooms</h6>
                                            <Link to="/" className="btn btn-sm btn-outline-primary">View Rooms</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="card bg-light border-0 text-center">
                                        <div className="card-body">
                                            <i className="bi bi-calendar-plus display-4 text-success mb-2"></i>
                                            <h6 className="fw-bold">New Booking</h6>
                                            <Link to="/book" className="btn btn-sm btn-outline-success">Book Now</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="card bg-light border-0 text-center">
                                        <div className="card-body">
                                            <i className="bi bi-clock-history display-4 text-info mb-2"></i>
                                            <h6 className="fw-bold">Booking History</h6>
                                            <Link to="/reservations" className="btn btn-sm btn-outline-info">View History</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
