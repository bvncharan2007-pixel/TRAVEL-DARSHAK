
import { Link } from 'react-router-dom';
import { Search, Map, Shield, Star, Users, MapPin } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section - Food Munch Style */}
            <div 
                className="relative h-screen flex items-center justify-center text-center"
                style={{
                    backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                <div className="text-center space-y-6">
                    <h1 className="text-5xl md:text-7xl font-light text-white mb-4 tracking-tight">
                        Find Your Perfect Travel Guide
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 font-light mb-8 max-w-2xl mx-auto">
                        Explore Smart & Authentic
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link 
                            to="/register" 
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors shadow-lg"
                        >
                            Find Guides
                        </Link>
                        <Link 
                            to="/login" 
                            className="bg-transparent border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors"
                        >
                            Become a Guide
                        </Link>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="bg-blue-50 py-16" id="wcuSection">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Travel Darshak?</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We connect you with verified local experts who provide authentic travel experiences.
                        </p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search className="w-10 h-10 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Easy Guide Search</h3>
                            <p className="text-gray-600">
                                Filter guides by language, location, and expertise to find your perfect travel companion for any destination.
                            </p>
                        </div>
                        
                        <div className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Shield className="w-10 h-10 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Verified Guides</h3>
                            <p className="text-gray-600">
                                All our guides pass rigorous verification process to ensure your safety and the highest quality experience.
                            </p>
                        </div>
                        
                        <div className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
                            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Map className="w-10 h-10 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Local Experiences</h3>
                            <p className="text-gray-600">
                                Discover hidden gems and authentic local culture that you won't find in any guidebook or tourist site.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Explore Destinations Section */}
            <div className="bg-white py-16" id="exploreDestinations">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Explore Destinations</h2>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                            <div className="relative h-48">
                                <img 
                                    src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                                    alt="Historical Tours" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-lg text-gray-800 mb-2">Historical Tours</h3>
                                <Link to="/register" className="text-yellow-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                    Explore Now 
                                    <svg width="16px" height="16px" viewBox="0 0 16 16" className="fill-current">
                                        <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                            <div className="relative h-48">
                                <img 
                                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                                    alt="Adventure Tours" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-lg text-gray-800 mb-2">Adventure Tours</h3>
                                <Link to="/register" className="text-yellow-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                    Explore Now 
                                    <svg width="16px" height="16px" viewBox="0 0 16 16" className="fill-current">
                                        <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                            <div className="relative h-48">
                                <img 
                                    src="https://images.unsplash.com/photo-1555400082-8dd4d78c670b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                                    alt="Cultural Tours" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-lg text-gray-800 mb-2">Cultural Tours</h3>
                                <Link to="/register" className="text-yellow-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                    Explore Now 
                                    <svg width="16px" height="16px" viewBox="0 0 16 16" className="fill-current">
                                        <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                            <div className="relative h-48">
                                <img 
                                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                                    alt="Food Tours" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-lg text-gray-800 mb-2">Food Tours</h3>
                                <Link to="/register" className="text-yellow-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                    Explore Now 
                                    <svg width="16px" height="16px" viewBox="0 0 16 16" className="fill-current">
                                        <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

export default Home;
            {/* How It Works Section */}
            <div className="bg-blue-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <img 
                                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                                alt="Travel Guide Experience" 
                                className="w-full rounded-2xl shadow-lg"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="text-4xl font-bold text-gray-800 mb-6">
                                Fresh, Authentic, Local, Amazing Experiences
                            </h2>
                            <p className="text-lg text-gray-600 mb-8">
                                Say no to generic tourist traps and go fully authentic with our network of verified local guides. 
                                Experience the true culture and hidden gems with passionate locals who know their cities inside out.
                            </p>
                            <Link 
                                to="/register" 
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors shadow-lg inline-block"
                            >
                                Start Your Journey
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Guide Services Section */}
            <div className="bg-white py-16" id="guideServices">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-800 mb-6">Guide Services & Booking</h2>
                            <p className="text-lg text-gray-600 mb-8">
                                Enjoy hassle-free booking with multiple guide options available for you. Get real-time availability 
                                and connect with your guide instantly. Plus, you get verified reviews and ratings for every guide.
                            </p>
                            <Link 
                                to="/login" 
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors shadow-lg inline-block"
                            >
                                Find Guides Now
                            </Link>
                            <div className="flex gap-4 mt-6">
                                <div className="flex items-center gap-2">
                                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                                    <span className="text-sm text-gray-600 font-medium">Verified Reviews</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="w-5 h-5 text-blue-500" />
                                    <span className="text-sm text-gray-600 font-medium">Expert Guides</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-green-500" />
                                    <span className="text-sm text-gray-600 font-medium">Local Knowledge</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <img 
                                src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                                alt="Guide Services" 
                                className="w-full rounded-2xl shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="bg-yellow-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">
                            Thank you for being a valuable traveler to us.
                        </h2>
                        <p className="text-lg text-gray-600">We have amazing experiences waiting for you</p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm">
                                <div className="flex items-center gap-4 mb-4">
                                    <img 
                                        src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
                                        alt="Sarah" 
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    <div>
                                        <h4 className="font-bold text-gray-800">Sarah Johnson</h4>
                                        <div className="flex text-yellow-500">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-current" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-600">
                                    "Amazing experience! My guide showed me places I never would have found on my own. 
                                    Highly recommend Travel Darshak!"
                                </p>
                            </div>
                            
                            <Link 
                                to="/register" 
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors shadow-lg inline-block"
                            >
                                Join Our Community
                            </Link>
                        </div>
                        
                        <div className="text-center">
                            <img 
                                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                                alt="Happy Travelers" 
                                className="w-full rounded-2xl shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Follow Us Section */}
            <div className="bg-white py-16" id="followUs">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold text-gray-800 mb-8">Follow Us</h2>
                    <div className="flex justify-center gap-6">
                        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center hover:bg-yellow-200 transition-colors cursor-pointer">
                            <i className="fab fa-twitter text-2xl text-yellow-600"></i>
                        </div>
                        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center hover:bg-yellow-200 transition-colors cursor-pointer">
                            <i className="fab fa-instagram text-2xl text-yellow-600"></i>
                        </div>
                        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center hover:bg-yellow-200 transition-colors cursor-pointer">
                            <i className="fab fa-facebook text-2xl text-yellow-600"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;