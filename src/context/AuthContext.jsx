
import { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initialize mock data
        storageService.initialize();

        // Check for active session
        const currentUser = storageService.getCurrentUser();
        if (currentUser) {
            setUser(currentUser);
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        try {
            const loggedInUser = storageService.login(email, password);
            setUser(loggedInUser);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const register = (userData) => {
        try {
            // Check if user exists
            if (storageService.findUserByEmail(userData.email)) {
                throw new Error("Email already registered");
            }

            const newUser = { ...userData, id: Date.now().toString() };
            storageService.saveUser(newUser);

            // Auto login after register
            storageService.login(newUser.email, newUser.password);
            setUser(newUser);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const googleAuth = (role = 'tourist', email = "googleuser@example.com", name = "Google User") => {
        try {
            // Check if user exists
            let gUser = storageService.findUserByEmail(email);
            let isNewUser = false;
            
            if (!gUser) {
                isNewUser = true;
                gUser = {
                    name: name,
                    email: email,
                    password: "google_oauth_password_mock",
                    role: role,
                    id: Date.now().toString()
                };
                storageService.saveUser(gUser);
            }
            
            storageService.login(gUser.email, gUser.password);
            setUser(gUser);
            return { success: true, user: gUser, isNewUser };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const logout = () => {
        storageService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, googleAuth, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
