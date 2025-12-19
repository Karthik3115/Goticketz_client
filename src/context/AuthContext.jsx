import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const checkUser = async () => {
            try {
                const res = await axios.get('https://goticketz-server.onrender.com/api/auth/me', {
                    withCredentials: true
                });
                setUser(res.data.user);
                localStorage.setItem('user', JSON.stringify(res.data.user));
            } catch (error) {
                // Not logged in or token expired
                localStorage.removeItem('user');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkUser();
    }, []);

    const login = async (email, password) => {
        try {
            const res = await axios.post('https://goticketz-server.onrender.com/api/auth/login', { email, password }, {
                withCredentials: true // Important for cookies
            });
            setUser(res.data.user);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            return { success: true };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const register = async (name, email, password) => {
        try {
            await axios.post('https://goticketz-server.onrender.com/api/auth/register', { name, email, password });
            return { success: true };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = async () => {
        try {
            await axios.post('https://goticketz-server.onrender.com/api/auth/logout', {}, {
                withCredentials: true
            });
            setUser(null);
            localStorage.removeItem('user');
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
