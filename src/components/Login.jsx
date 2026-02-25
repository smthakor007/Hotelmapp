import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, signup } from '../redux/reducers/authReducer';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [isSignup, setIsSignup] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { error, isAuthenticated } = useSelector((state) => state.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isSignup) {
            dispatch(signup({ username, password, email }));
        } else {
            dispatch(login({ username, password }));
        }
    };

    const toggleMode = () => {
        setIsSignup(!isSignup);
        setUsername('');
        setPassword('');
        setEmail('');
    };

    if (isAuthenticated) {
        navigate('/');
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-5 col-lg-4">
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-body p-5">
                            <div className="text-center mb-4">
                                <h2 className="fw-bold mt-2">{isSignup ? 'Sign Up' : 'Sign In'}</h2>
                                <p className="text-muted">{isSignup ? 'Create your new account' : 'Welcome back! Please login'}</p>
                            </div>
                            <form onSubmit={handleSubmit}>
                                {error && <div className="alert alert-danger py-2 small">{error}</div>}
                                {isSignup && (
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold">Email</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope"></i></span>
                                            <input
                                                type="email"
                                                className="form-control bg-light border-start-0 ps-0"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>
                                )}
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Username</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-person"></i></span>
                                        <input
                                            type="text"
                                            className="form-control bg-light border-start-0 ps-0"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            required
                                            placeholder="Enter username"
                                        />
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold">Password</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-lock"></i></span>
                                        <input
                                            type="password"
                                            className="form-control bg-light border-start-0 ps-0"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            placeholder="Enter password"
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow">
                                    {isSignup ? 'Create Account' : 'Login to Account'}
                                </button>
                            </form>
                            <div className="mt-4 text-center">
                                <p className="small text-muted mb-0">
                                    {isSignup ? 'Already have an account?' : "Don't have an account?"}
                                    <button 
                                        type="button" 
                                        className="btn btn-link p-0 ms-1 text-primary text-decoration-none"
                                        onClick={toggleMode}
                                    >
                                        {isSignup ? 'Sign In' : 'Sign Up'}
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
