import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { storageService } from '../services/storage';
import { Card, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Search, MapPin, ShoppingCart, Trash2, ArrowRight, X, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const TouristDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addToast } = useToast();
    const [places, setPlaces] = useState([]);
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [myBookings, setMyBookings] = useState([]);

    useEffect(() => {
        const allPlaces = storageService.getPlaces();
        setPlaces(allPlaces);
        setCart(storageService.getCart());
        if (user) {
            const allBookings = storageService.getBookings();
            setMyBookings(allBookings.filter(b => b.touristId === user.id));
        }
    }, [user]);

    const filteredPlaces = places.filter(place =>
        place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        place.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleRemoveFromCart = (subPlaceId) => {
        const updatedCart = storageService.removeFromCart(subPlaceId);
        setCart(updatedCart);
    };

    const handleStartJourney = () => {
        if (cart.length === 0) {
            addToast('Please select at least one attraction!', 'warning');
            return;
        }
        // Save current cart and navigate to guide selection for the whole journey
        navigate(`/place/journey/guides?mode=journey`);
    };

    return (
        <div className="relative min-h-screen pb-20">
            <div className="space-y-12">
                <div className="flex justify-between items-end">
                    <div className="space-y-2">
                        <h1 className="text-5xl font-black text-gray-900 tracking-tight leading-none">
                            Discover <span className="text-sky-600">India</span>
                        </h1>
                        <p className="text-xl text-gray-500 font-medium">Find your next adventure and local experts.</p>
                    </div>
                    <Button
                        variant="ghost"
                        className="relative p-4 rounded-2xl hover:bg-sky-50 transition-all group active:scale-95 border border-gray-100 shadow-sm"
                        onClick={() => setIsCartOpen(true)}
                    >
                        <ShoppingCart className="w-8 h-8 text-sky-600 group-hover:scale-110 transition-transform" />
                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full ring-4 ring-white shadow-lg">
                                {cart.length}
                            </span>
                        )}
                    </Button>
                </div>

                {/* Active Journeys Section */}
                {myBookings.length > 0 && (
                    <div id="myJourneys" className="space-y-4 pt-4">
                        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">My Journeys <span className="bg-sky-100 text-sky-600 text-sm px-2 py-1 rounded-full">{myBookings.length}</span></h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {myBookings.map(b => (
                                <Card key={b.id} className="cursor-pointer hover:shadow-lg transition-all active:scale-[0.98] border-gray-100" onClick={() => navigate(`/journey/${b.id}`)}>
                                    <div className="p-5 space-y-3">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900">{b.placeName}</h3>
                                                <p className="text-sm text-gray-500 mb-2">with {b.guideName}</p>
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-gray-100 rounded-md text-gray-600 shadow-sm">{b.status}</span>
                                        </div>
                                        <p className="text-xs text-gray-400 font-medium">Scheduled: {new Date(b.date).toLocaleDateString()}</p>
                                        
                                        {b.status === 'ACCEPTED' && (
                                            <div className="mt-4 bg-green-50 border border-green-200 text-green-700 text-sm font-bold px-4 py-3 rounded-xl flex items-center justify-center shadow-sm">
                                                🎊 Your guide accepted your journey!
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}

                {/* Search Bar */}
                <div className="max-w-xl mx-auto py-4">
                    <div className="relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-sky-500 transition-colors" />
                        <Input
                            placeholder="Search by city..."
                            className="w-full pl-14 pr-8 py-4 text-base rounded-[2rem] border-none bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] focus:ring-4 focus:ring-sky-100 transition-all font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Places Grid - Style Exactly Matching Screenshot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPlaces.map((place) => (
                        <Card
                            key={place.id}
                            className="group relative flex flex-col overflow-hidden rounded-3xl border-none bg-white shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
                            onClick={() => navigate(`/place/${place.id}/subplaces`)}
                        >
                            {/* Image Section */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={place.image}
                                    alt={place.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                <div className="absolute top-4 left-4">
                                    <div className="bg-white text-gray-900 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                                        DESTINED
                                    </div>
                                </div>

                                <div className="absolute bottom-4 left-5 right-5">
                                    <div className="flex items-center gap-1.5 text-sky-400 mb-1">
                                        <MapPin className="w-3.5 h-3.5" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">{place.location}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white leading-tight">{place.name}</h3>
                                </div>
                            </div>

                            {/* Content Section */}
                            <CardContent className="p-6 flex flex-col flex-1 gap-6">
                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                                    {place.description}
                                </p>

                                <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-gray-50">
                                    <Button
                                        variant="outline"
                                        className="flex-1 rounded-xl font-bold text-sky-600 hover:bg-sky-50 border-sky-100 h-11"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/place/${place.id}/subplaces`);
                                        }}
                                    >
                                        Details
                                    </Button>
                                    <Button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/place/${place.id}/subplaces`);
                                        }}
                                        className="flex-1 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold h-11 transition-all active:scale-95 shadow-md shadow-sky-100"
                                    >
                                        Plan Trip
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {filteredPlaces.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                            <Search className="w-10 h-10 text-gray-300" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-gray-900">No destinations found</h3>
                            <p className="text-gray-500 max-w-sm mx-auto">We couldn't find what you're looking for. Try search again.</p>
                        </div>
                        <Button variant="ghost" onClick={() => setSearchTerm('')} className="text-sky-600 font-bold hover:bg-sky-50 px-8 py-3 rounded-xl">Clear search</Button>
                    </div>
                )}
            </div>

            {/* Cart Slide-over (Right Side) */}
            <div className={`fixed inset-0 z-50 transition-opacity duration-500 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsCartOpen(false)} />
                <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-[0_0_100px_rgba(0,0,0,0.2)] transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex flex-col h-full">
                        <div className="flex items-center justify-between p-8 border-b border-gray-100">
                            <div className="flex items-center gap-4">
                                <h2 className="text-3xl font-black text-gray-900">Itinerary</h2>
                                <span className="bg-sky-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-lg shadow-sky-200">{cart.length}</span>
                            </div>
                            <button onClick={() => setIsCartOpen(false)} className="p-3 hover:bg-gray-100 rounded-2xl transition-all active:scale-90">
                                <X className="w-8 h-8 text-gray-400" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 space-y-8">
                            {cart.length === 0 ? (
                                <div className="text-center py-20 space-y-6">
                                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto ring-4 ring-gray-200/20">
                                        <ShoppingCart className="w-10 h-10 text-gray-200" />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-xl font-bold text-gray-400">Your itinerary is empty</p>
                                        <p className="text-sm text-gray-300">Add sub-places to start planning your trip</p>
                                    </div>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="group relative flex gap-6 p-4 rounded-3xl hover:bg-sky-50/50 transition-all border border-transparent hover:border-sky-100">
                                        <div className="w-28 h-24 rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="font-bold text-gray-900 text-lg leading-tight uppercase tracking-tight">{item.name}</h4>
                                                <button
                                                    onClick={() => handleRemoveFromCart(item.id)}
                                                    className="p-1 text-gray-300 hover:text-red-500 transition-colors"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>
                                            <p className="text-xs font-bold text-sky-600 mb-3 flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {item.estimatedTime || 'Flexible'}
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] bg-white border border-gray-100 px-2 py-0.5 rounded-full text-gray-400 font-bold uppercase tracking-widest">Attraction</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-8 border-t bg-gray-50/50 backdrop-blur-md">
                            <Button
                                onClick={handleStartJourney}
                                className="w-full py-6 rounded-[2rem] bg-sky-500 hover:bg-sky-600 text-white text-xl font-black flex items-center justify-center gap-4 shadow-xl shadow-sky-100 transition-all hover:scale-[1.02] active:scale-[0.98] group"
                                disabled={cart.length === 0}
                            >
                                Find Your Guide <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <p className="text-[10px] text-center text-gray-400 mt-6 uppercase tracking-[0.3em] font-black">
                                ID-Verified Verified Guides Only
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TouristDashboard;
