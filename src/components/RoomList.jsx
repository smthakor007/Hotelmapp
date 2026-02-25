import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRooms, sortRooms, filterRooms } from '../redux/reducers/roomReducer';
import RoomDetails from './RoomDetails.jsx';

const RoomList = () => {
    const dispatch = useDispatch();
    const { filteredItems, loading, error } = useSelector((state) => state.rooms);

    const [filterType, setFilterType] = useState('All');
    const [filterAvailability, setFilterAvailability] = useState('All');
    const [filterFeature, setFilterFeature] = useState('');
    const [sortOrder, setSortOrder] = useState('default');

    useEffect(() => {
        dispatch(fetchRooms());
    }, [dispatch]);

    const handleFilter = (type, availability, feature) => {
        setFilterType(type);
        setFilterAvailability(availability);
        setFilterFeature(feature);
        dispatch(filterRooms({ type, availability, feature }));
    };

    const handleSort = (order) => {
        setSortOrder(order);
        dispatch(sortRooms(order));
    };

    if (loading) return (
        <div className="d-flex justify-content-center my-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    if (error) return <div className="alert alert-danger m-5">Error: {error}</div>;

    return (
        <div className="container py-4">
            <div className="row mb-4 align-items-end g-3">
                <div className="col-md-2">
                    <label className="form-label small fw-bold">Room Type</label>
                    <select
                        className="form-select"
                        value={filterType}
                        onChange={(e) => handleFilter(e.target.value, filterAvailability, filterFeature)}
                    >
                        <option value="All">All Types</option>
                        <option value="Standard">Standard</option>
                        <option value="Deluxe">Deluxe</option>
                        <option value="Suite">Suite</option>
                        <option value="Economic">Economic</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label small fw-bold">Availability</label>
                    <select
                        className="form-select"
                        value={filterAvailability}
                        onChange={(e) => handleFilter(filterType, e.target.value, filterFeature)}
                    >
                        <option value="All">All Status</option>
                        <option value="Available">Available</option>
                        <option value="Booked">Booked</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label small fw-bold">Features</label>
                    <select
                        className="form-select"
                        value={filterFeature}
                        onChange={(e) => handleFilter(filterType, filterAvailability, e.target.value)}
                    >
                        <option value="">All Features</option>
                        <option value="WiFi">WiFi</option>
                        <option value="AC">AC</option>
                        <option value="Kitchenette">Kitchenette</option>
                        <option value="TV">TV</option>
                    </select>
                </div>
                <div className="col-md-3">
                    <label className="form-label small fw-bold">Sort By</label>
                    <select
                        className="form-select"
                        value={sortOrder}
                        onChange={(e) => handleSort(e.target.value)}
                    >
                        <option value="default">Default</option>
                        <option value="priceLowHigh">Price: Low to High</option>
                        <option value="priceHighLow">Price: High to Low</option>
                        <option value="type">Room Type</option>
                        <option value="availability">Availability</option>
                    </select>
                </div>
                <div className="col-md-3 text-md-end">
                    <p className="text-muted mb-0 small">Showing {filteredItems.length} rooms</p>
                </div>
            </div>

            <div className="row g-4">
                {filteredItems.length > 0 ? (
                    filteredItems.map((room) => (
                        <div key={room.id} className="col-sm-6 col-lg-4 col-xl-3">
                            <RoomDetails room={room} />
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center py-5">
                        <i className="bi bi-search display-1 text-muted opacity-25"></i>
                        <h3 className="mt-3">No rooms found matching your criteria</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RoomList;
