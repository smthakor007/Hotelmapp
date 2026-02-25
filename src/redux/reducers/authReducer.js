import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: JSON.parse(localStorage.getItem('user')) || null,
    users: JSON.parse(localStorage.getItem('users')) || [
        { id: '1', username: 'admin', password: 'password123', email: 'admin@hotel.com', role: 'admin' }
    ],
    isAuthenticated: !!localStorage.getItem('user'),
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            const { username, password } = action.payload;
            const user = state.users.find(u => u.username === username && u.password === password);
            
            if (user) {
                const userSession = { id: user.id, username: user.username, email: user.email, role: user.role };
                state.user = userSession;
                state.isAuthenticated = true;
                state.error = null;
                localStorage.setItem('user', JSON.stringify(userSession));
            } else {
                state.error = 'Invalid username or password';
            }
        },
        signup: (state, action) => {
            const { username, password, email } = action.payload;
            
           
            if (state.users.some(u => u.username === username)) {
                state.error = 'Username already exists';
                return;
            }
            
         
            if (state.users.some(u => u.email === email)) {
                state.error = 'Email already registered';
                return;
            }
            
           
            const newUser = {
                id: Date.now().toString(),
                username,
                password,
                email,
                role: 'user'
            };
            
            state.users.push(newUser);
            localStorage.setItem('users', JSON.stringify(state.users));
            
         
            const userSession = { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role };
            state.user = userSession;
            state.isAuthenticated = true;
            state.error = null;
            localStorage.setItem('user', JSON.stringify(userSession));
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('user');
        }
    }
});

export const { login, logout, signup } = authSlice.actions;
export default authSlice.reducer;
