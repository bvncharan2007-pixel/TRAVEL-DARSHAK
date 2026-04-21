
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Footer = () => {
    const { user } = useAuth();

    return (
        <footer className="bg-gray-800 text-white py-16">
            <div className="container mx-auto px-4 text-center">
                {/* Logo */}
                <div className="mb-8">
                    <Link to={user ? `/${user.role}-dashboard` : "/"} className="inline-flex items-center gap-3">
                        <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                            <MapPin className="w-7 h-7 text-white" />
                        </div>
                        <span className="text-2xl font-bold">
                            Travel <span className="text-yellow-400">Darshak</span>
                        </span>
                    </Link>
                </div>

                {/* Contact Info */}
                <div className="space-y-4 mb-8">
                    <h3 className="text-xl font-bold text-yellow-400">
                        connect@traveldarshak.com
                    </h3>
                    <p className="text-gray-300">
                        123 Travel Hub, New Delhi, India.
                    </p>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 pt-8">
                    <p className="text-gray-400 text-sm">
                        © 2026 Travel Darshak. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
