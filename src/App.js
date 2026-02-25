import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import RoomList from './components/RoomList';
import ReservationForm from './components/ReservationForm';
import ReservationList from './components/ReservationList';
import Login from './components/Login';
import Profile from './components/Profile';
import PrivateRoute from './components/PrivateRoute';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App min-vh-100 bg-light">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<RoomList />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route element={<PrivateRoute />}>
              <Route path="/book" element={<ReservationForm />} />
              <Route path="/reservations" element={<ReservationList />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Routes>
        </main>
        <footer className="py-4 bg-white mt-auto border-top">
          <div className="container text-center">
            <p className="text-muted mb-0">&copy; 2026 HOTEL SKYnp  Management System. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
