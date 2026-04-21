
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, User, LogOut, Compass } from 'lucide-react';
import { storageService } from '../services/storage';
import { useEffect, useState } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [notificationCount, setNotificationCount] = useState(0);

    useEffect(() => {
        if (user) {
            const allBookings = storageService.getBookings();
            if (user.role === 'tourist') {
                const myBookings = allBookings.filter(b => b.touristId === user.id);
                const lastSeen = parseInt(localStorage.getItem(`last_seen_journeys_${user.id}`) || '0', 10);
                setNotificationCount(Math.max(0, myBookings.length - lastSeen));
            } else if (user.role === 'guide') {
                const guideProfile = storageService.getGuideByUserId(user.id);
                if (guideProfile) {
                    const pendingRequests = allBookings.filter(b => b.guideId === guideProfile.id && b.status === 'PENDING');
                    const lastSeen = parseInt(localStorage.getItem(`last_seen_requests_${user.id}`) || '0', 10);
                    setNotificationCount(Math.max(0, pendingRequests.length - lastSeen));
                }
            }
        }
    }, [user]);

    const handleDismissTouristNotifications = () => {
        setNotificationCount(0);
        const allBookings = storageService.getBookings();
        const myBookings = allBookings.filter(b => b.touristId === user.id);
        localStorage.setItem(`last_seen_journeys_${user.id}`, myBookings.length);
    };

    const handleDismissGuideNotifications = () => {
        setNotificationCount(0);
        if (user.role === 'guide') {
            const allBookings = storageService.getBookings();
            const guideProfile = storageService.getGuideByUserId(user.id);
            if (guideProfile) {
                const pendingRequests = allBookings.filter(b => b.guideId === guideProfile.id && b.status === 'PENDING');
                localStorage.setItem(`last_seen_requests_${user.id}`, pendingRequests.length);
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-white shadow-sm">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to={user ? `/${user.role}-dashboard` : "/"} className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                            <MapPin className="w-7 h-7 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-gray-800">
                            Travel <span className="text-yellow-600">Darshak</span>
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden lg:flex items-center space-x-6">
                        <a href="/#wcuSection" className="text-gray-700 hover:text-yellow-600 font-medium transition-colors">
                            Why Choose Us?
                        </a>
                        <a href="/#exploreDestinations" className="text-gray-700 hover:text-yellow-600 font-medium transition-colors">
                            Explore Destinations
                        </a>
                        <a href="/#guideServices" className="text-gray-700 hover:text-yellow-600 font-medium transition-colors">
                            Guide Services
                        </a>
                        <a href="/#followUs" className="text-gray-700 hover:text-yellow-600 font-medium transition-colors">
                            Follow Us
                        </a>
                        
                        {user && (
                            <>
                                <Link 
                                    to={`/${user.role}-dashboard`} 
                                    className="text-gray-700 hover:text-yellow-600 font-medium transition-colors"
                                >
                                    Dashboard
                                </Link>
                                {user.role === 'tourist' && (
                                    <Link
                                        to="/tourist-dashboard"
                                        className="relative text-gray-700 hover:text-yellow-600 transition-colors"
                                        title="My Journeys"
                                        onClick={handleDismissTouristNotifications}
                                    >
                                        <Compass className="w-5 h-5" />
                                        {notificationCount > 0 && (
                                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-black px-1.5 min-w-[16px] text-center rounded-full shadow-sm">
                                                {notificationCount}
                                            </span>
                                        )}
                                    </Link>
                                )}

                            </>
                        )}
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex items-center gap-4">
                        {!user ? (
                            <>
                                <Link 
                                    to="/login" 
                                    className="text-gray-700 hover:text-yellow-600 font-medium transition-colors px-4 py-2"
                                >
                                    Login
                                </Link>
                                <Link 
                                    to="/register" 
                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg"
                                >
                                    Sign Up
                                </Link>
                            </>
                        ) : (
                            <div className="flex items-center gap-1">
                                <Link
                                    to="/profile"
                                    className="relative flex items-center justify-center text-gray-600 hover:text-sky-600 transition-colors p-2 rounded-lg hover:bg-sky-50"
                                    title="My Profile"
                                    onClick={handleDismissGuideNotifications}
                                >
                                    <User className="w-5 h-5" />
                                    {user.role === 'guide' && notificationCount > 0 && (
                                        <span className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-black px-1 min-w-[14px] text-center rounded-full shadow-sm transform translate-x-1/2 -translate-y-1/4">
                                            {notificationCount}
                                        </span>
                                    )}
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors p-2 rounded-lg hover:bg-red-50"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
