import React from 'react';
import { Link } from 'react-router-dom';

const RoomDetails = ({ room }) => {
    return (
        <div className="card h-100 shadow-sm border-0 room-card">
            <div className="position-relative">
                <img
                    src={room.image}
                    className="card-img-top"
                    alt={room.name}
                    style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className={`badge position-absolute top-0 end-0 m-3 ${room.available ? 'bg-success' : 'bg-danger'}`}>
                    {room.available ? 'Available' : 'Booked'}
                </div>
            </div>
            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title fw-bold mb-0">{room.name}</h5>
                    <span className="text-primary fw-bold">${room.price}/night</span>
                </div>
                <p className="text-muted small mb-3">{room.type}</p>
                <div className="mb-3">
                    {room.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="badge bg-light text-dark border me-1 mb-1">
                            {feature}
                        </span>
                    ))}
                </div>
                <div className="mt-auto">
                    <Link
                        to={`/book?roomId=${room.id}`}
                        className={`btn w-100 rounded-pill ${room.available ? 'btn-primary' : 'btn-secondary disabled'}`}
                    >
                        {room.available ? 'Book Now' : 'Room Busy'}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default RoomDetails;
