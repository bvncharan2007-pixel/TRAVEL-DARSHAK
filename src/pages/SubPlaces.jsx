import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ChevronLeft, Clock, ShoppingCart, Plus, Minus, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const SubPlaces = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [place, setPlace] = useState(null);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const foundPlace = storageService.getPlaceById(id);
        if (foundPlace) {
            setPlace(foundPlace);
        } else {
            navigate('/tourist-dashboard');
        }
        setCart(storageService.getCart());
    }, [id, navigate]);

    const handleAddToCart = (subPlace) => {
        const subPlaceWithParent = {
            ...subPlace,
            parentId: place.id,
            parentName: place.name,
            parentLocation: place.location
        };
        const updatedCart = storageService.addToCart(subPlaceWithParent);
        setCart(updatedCart);
        addToast(`Added ${subPlace.name} to itinerary!`, 'success');
    };

    const handleRemoveFromCart = (subPlaceId) => {
        const updatedCart = storageService.removeFromCart(subPlaceId);
        setCart(updatedCart);
        addToast('Removed from itinerary', 'info');
    };

    const isInCart = (subPlaceId) => cart.some(item => item.id === subPlaceId);

    if (!place) return <div className="p-8 text-center">Loading...</div>;

    const selectedInPlace = cart.filter(item => item.parentId === place.id).length;

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-4">
                    <button
                        onClick={() => navigate('/tourist-dashboard')}
                        className="group flex items-center gap-2 text-gray-500 hover:text-sky-600 font-bold transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        Back to Regions
                    </button>
                    <div>
                        <div className="flex items-center gap-3 text-sky-600 mb-2">
                            <MapPin className="w-5 h-5" />
                            <span className="text-sm font-black uppercase tracking-widest">{place.location}</span>
                        </div>
                        <h1 className="text-5xl font-black text-gray-900 tracking-tight">{place.name}</h1>
                        <p className="text-xl text-gray-500 mt-2 font-medium">Explore the best landmarks and hidden gems.</p>
                    </div>
                </div>

                {selectedInPlace > 0 && (
                    <div className="bg-sky-500 p-6 rounded-[2rem] text-white flex items-center gap-8 shadow-xl shadow-sky-100 animate-in fade-in slide-in-from-right-4 duration-500">
                        <div className="space-y-1">
                            <p className="text-sky-100 text-[10px] font-black uppercase tracking-widest">Plan progress</p>
                            <p className="text-xl font-black">{selectedInPlace} Landmarks Selected</p>
                        </div>
                        <Button
                            onClick={() => navigate(`/place/${place.id}/guides`)}
                            className="bg-white text-sky-600 hover:bg-sky-50 font-black rounded-2xl px-8 h-12 flex items-center gap-2 shadow-sm"
                        >
                            Find Guides <ArrowRight className="w-5 h-5" />
                        </Button>
                    </div>
                )}
            </div>

            {/* Sub-places Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {place.subPlaces && place.subPlaces.map((subPlace) => (
                    <Card
                        key={subPlace.id}
                        className={`group relative flex flex-col overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500 h-[450px] ${isInCart(subPlace.id) ? 'border-sky-500 shadow-sky-50' : 'border-transparent bg-white shadow-lg hover:shadow-2xl'
                            }`}
                    >
                        {/* Image Container */}
                        <div className="relative h-1/2 overflow-hidden">
                            <img
                                src={subPlace.image}
                                alt={subPlace.name}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000'; }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                            {isInCart(subPlace.id) && (
                                <div className="absolute top-4 right-4 bg-sky-500 text-white p-2 rounded-full shadow-lg animate-in zoom-in duration-300">
                                    <CheckCircle2 className="w-6 h-6" />
                                </div>
                            )}

                            <div className="absolute bottom-4 left-6">
                                <h3 className="text-2xl font-black text-white tracking-tight">{subPlace.name}</h3>
                            </div>
                        </div>

                        <CardContent className="p-8 flex flex-col justify-between flex-1">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-gray-400">
                                    <Clock className="w-4 h-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">{subPlace.estimatedTime || '2-3 hours'}</span>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed font-medium line-clamp-3">
                                    {subPlace.description || "A must-visit attraction offering unique cultural and historical insights."}
                                </p>
                            </div>

                            <div className="pt-6">
                                {isInCart(subPlace.id) ? (
                                    <Button
                                        onClick={() => handleRemoveFromCart(subPlace.id)}
                                        variant="outline"
                                        className="w-full h-14 rounded-2xl border-2 border-red-100 text-red-500 hover:bg-red-50 font-bold flex items-center gap-2 transition-all"
                                    >
                                        <Minus className="w-5 h-5" /> Remove from Plan
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={() => handleAddToCart(subPlace)}
                                        className="w-full h-14 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-sky-100"
                                    >
                                        <Plus className="w-5 h-5" /> Add to Plan
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {(!place.subPlaces || place.subPlaces.length === 0) && (
                <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-4 border-dashed border-gray-100">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <MapPin className="w-10 h-10 text-gray-300" />
                    </div>
                    <p className="text-2xl font-bold text-gray-400">No landmarks listed yet</p>
                    <p className="text-gray-500 mt-2 font-medium">We're still mapping out the best spots for this region.</p>
                    <Button
                        className="mt-8 px-10 h-14 rounded-2xl bg-gray-900 text-white font-bold"
                        onClick={() => navigate(`/place/${place.id}/guides`)}
                    >
                        View Guides Anyway
                    </Button>
                </div>
            )}
        </div>
    );
};

export default SubPlaces;
