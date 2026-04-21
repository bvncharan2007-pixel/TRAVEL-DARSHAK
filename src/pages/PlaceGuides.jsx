import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { storageService } from '../services/storage';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { MapPin, Star, ArrowLeft, CheckCircle, Send, Globe, Briefcase } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const PlaceGuides = () => {
    const { id, subPlaceId } = useParams();
    const navigate = useNavigate();
    const { search } = useLocation();
    const { user } = useAuth();
    const { addToast } = useToast();

    // Check if we are in journey mode (booking for multiple places in cart)
    const isJourneyMode = useMemo(() => new URLSearchParams(search).get('mode') === 'journey' || id === 'journey', [id, search]);

    const [place, setPlace] = useState(null);
    const [subPlace, setSubPlace] = useState(null);
    const [itinerary, setItinerary] = useState([]);
    const [guides, setGuides] = useState([]);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedGuide, setSelectedGuide] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingSuccess, setBookingSuccess] = useState(false);

    useEffect(() => {
        if (isJourneyMode) {
            const cartItems = storageService.getCart();
            setItinerary(cartItems);
            if (cartItems.length > 0) {
                // If in journey mode, use the first place as a placeholder or title
                setPlace({ name: 'Your Custom Journey', location: 'Multiple Locations', image: cartItems[0].image });
            }
        } else {
            const foundPlace = storageService.getPlaceById(id);
            setPlace(foundPlace);

            if (subPlaceId && foundPlace && foundPlace.subPlaces) {
                const foundSubPlace = foundPlace.subPlaces.find(sp => sp.id === subPlaceId);
                setSubPlace(foundSubPlace);
            }
        }

        // Filter verified guides
        const allGuides = storageService.getGuides();
        setGuides(allGuides.filter(g => g.isVerified));

        setLoading(false);
    }, [id, subPlaceId, isJourneyMode]);

    const handleRequestGuide = (guide) => {
        setSelectedGuide(guide);
        setIsBookingModalOpen(true);
    };

    const confirmBooking = () => {
        if (!selectedGuide || !user) return;

        const bookingData = {
            touristId: user.id,
            guideId: selectedGuide.id,
            touristName: user.name,
            guideName: selectedGuide.name,
            status: 'PENDING',
            date: new Date().toISOString(),
        };

        if (isJourneyMode) {
            bookingData.placeName = 'Custom Journey Plan';
            bookingData.itinerary = itinerary.map(item => ({
                id: item.id,
                name: item.name,
                location: item.location,
                image: item.image
            }));
        } else {
            bookingData.placeId = place.id;
            bookingData.subPlaceId = subPlace ? subPlace.id : null;
            bookingData.placeName = subPlace ? `${subPlace.name}, ${place.name}` : place.name;
            bookingData.itinerary = [{ id: place.id, name: bookingData.placeName, image: subPlace ? subPlace.image : place.image }];
        }

        storageService.createBooking(bookingData);

        if (isJourneyMode) {
            storageService.clearCart();
        }

        setBookingSuccess(true);
        addToast(`Journey request sent to ${selectedGuide.name}!`, 'success');

        setTimeout(() => {
            setBookingSuccess(false);
            setIsBookingModalOpen(false);
            setSelectedGuide(null);
            navigate('/tourist-dashboard');
        }, 2000);
    };

    if (loading) {
        return (
            <div className="space-y-8 animate-pulse">
                <div className="h-64 bg-gray-200 rounded-2xl w-full" />
                <div className="h-12 bg-gray-200 rounded-lg w-3/4" />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-64 bg-gray-200 rounded-xl" />
                    ))}
                </div>
            </div>
        );
    }

    if (!place && !isJourneyMode) return <div className="p-8 text-center">Place not found</div>;

    const displayImage = subPlace ? subPlace.image : place?.image;
    const displayName = isJourneyMode ? 'Your Journey Itinerary' : (subPlace ? subPlace.name : place?.name);
    const displayLocation = isJourneyMode ? `${itinerary.length} Destinations` : (subPlace ? `${place?.name}, ${place?.location}` : place?.location);

    return (
        <div className="space-y-8 pb-20">
            <Button variant="ghost" onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-sky-600 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back
            </Button>

            {/* Hero Section for Journey/Place */}
            <div className="relative h-72 rounded-3xl overflow-hidden shadow-xl">
                <img src={displayImage} alt={displayName} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-6 left-8 right-8 text-white">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-sky-600 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-widest ring-1 ring-sky-400">
                            Verified Guide Selection
                        </span>
                    </div>
                    <h1 className="text-4xl font-black mb-2 tracking-tight">{displayName}</h1>
                    <p className="text-lg opacity-90 flex items-center gap-2 font-medium">
                        <MapPin className="w-5 h-5 text-blue-400" /> {displayLocation}
                    </p>
                </div>
            </div>

            {/* Journey Details Bar (Only in Journey Mode) */}
            {isJourneyMode && itinerary.length > 0 && (
                <div className="bg-white border border-sky-100 p-6 rounded-3xl shadow-sm flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-sky-50 rounded-lg">
                            <Briefcase className="w-6 h-6 text-sky-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Experience Package</h3>
                            <p className="text-sm text-gray-500">Pick a guide to help you manage this multi-city trip</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {itinerary.map(item => (
                            <span key={item.id} className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-full border border-gray-200">
                                {item.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <div className="bg-sky-50/50 border border-sky-100 p-5 rounded-2xl text-sky-900">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-10 bg-sky-500 rounded-full" />
                    <div>
                        <p className="font-bold">Available Experts</p>
                        <p className="text-sm opacity-80">Request a verified local guide to start planning your perfect journey.</p>
                    </div>
                </div>
            </div>

            {/* Guides List */}
            {!user ? (
                <div className="bg-white p-8 rounded-3xl border border-gray-100 text-center shadow-sm flex flex-col items-center justify-center">
                    <Globe className="w-12 h-12 text-gray-300 mb-4" />
                    <h3 className="font-bold text-xl text-gray-800 mb-2">Guide Profiles Protected</h3>
                    <p className="text-gray-500 mb-6">Please log in to your account to view and request our verified guide profiles.</p>
                    <Button onClick={() => navigate('/login')} className="bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-xl px-8 shadow-lg shadow-sky-100">
                        Login to View Guides
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {guides.map((guide) => (
                    <Card key={guide.id} className="group relative flex flex-col overflow-hidden rounded-3xl border-none bg-white shadow-md hover:shadow-2xl transition-all duration-500">
                        <div className="p-6 flex-1 space-y-6">
                            <div className="flex items-center gap-5">
                                <div className="relative w-20 h-20 flex-shrink-0">
                                    <div className="absolute inset-0 bg-blue-200 rounded-full animate-pulse group-hover:scale-105 transition-transform" />
                                    <div className="relative w-full h-full bg-white p-1 rounded-full overflow-hidden shadow-inner">
                                        {guide.image ? (
                                            <img src={guide.image} alt={guide.name} className="w-full h-full object-cover rounded-full" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-sky-600 font-black text-2xl">{guide.name.charAt(0)}</div>
                                        )}
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 bg-green-500 border-2 border-white w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                                        <CheckCircle className="w-3 h-3 text-white" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <h3 className="font-black text-xl text-gray-900 group-hover:text-sky-600 transition-colors uppercase tracking-tight">{guide.name}</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="flex items-center text-yellow-500">
                                            <Star className="w-4 h-4 fill-current" />
                                            <span className="font-bold text-sm ml-1">{guide.rating}</span>
                                        </div>
                                        <span className="text-gray-300">|</span>
                                        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{guide.experience} Exp</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex flex-wrap gap-2">
                                    {(Array.isArray(guide.languages) ? guide.languages : [guide.languages]).map(lang => (
                                        <span key={lang} className="bg-gray-50 text-gray-600 text-[10px] font-black px-2 py-1 rounded-lg uppercase border border-gray-100">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                                    {guide.bio}
                                </p>
                            </div>

                            {guide.availableForHosting && (
                                <div className="flex items-center gap-2 bg-purple-50 text-purple-700 text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-wider w-fit">
                                    🏠 Hosting Ready
                                </div>
                            )}
                        </div>
                        <div className="p-4 bg-gray-50/50 border-t border-gray-100 flex gap-3">
                            <Button variant="ghost" className="flex-1 rounded-xl font-bold text-gray-500 hover:bg-white hover:text-sky-600 transition-all" onClick={() => navigate(`/guide/${guide.id}`)}>
                                Profile
                            </Button>
                            <Button
                                className="flex-1 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold shadow-lg shadow-sky-100 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                onClick={() => handleRequestGuide(guide)}
                            >
                                Request Pack
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
            )}

            {/* Booking Modal */}
            <Modal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                title={bookingSuccess ? 'Expedition Request Sent!' : `Choose ${selectedGuide?.name}`}
            >
                {bookingSuccess ? (
                    <div className="text-center py-10 space-y-6">
                        <div className="relative w-24 h-24 mx-auto">
                            <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20" />
                            <div className="relative w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <CheckCircle className="w-12 h-12" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-black text-gray-900 uppercase">Request Secured</h2>
                            <p className="text-gray-500">
                                Your journey request has been beamed to <strong>{selectedGuide?.name}</strong>. They will review your itinerary shortly.
                            </p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-2xl border border-dashed border-gray-200">
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Next Phase</p>
                            <p className="text-sm font-medium text-gray-600">Check your dashboard for status updates.</p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="p-4 bg-sky-50 rounded-2xl border border-sky-100 space-y-4">
                            <p className="text-gray-900 font-bold uppercase tracking-tight text-sm">Review Selection</p>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Destination(s):</span>
                                    <span className="font-bold text-gray-900">{isJourneyMode ? `${itinerary.length} Selected` : place?.name}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Guide Assigned:</span>
                                    <span className="font-bold text-gray-900">{selectedGuide?.name}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Protocol</p>
                            <div className="flex items-start gap-3 p-3 rounded-xl bg-yellow-50/50 border border-yellow-100">
                                <div className="mt-0.5 text-yellow-600">
                                    <Globe className="w-4 h-4" />
                                </div>
                                <p className="text-xs text-yellow-800 leading-relaxed font-medium">
                                    Once accepted, you and your guide will coordinate through the private journey portal to finalize the schedule and logistics.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <Button variant="ghost" onClick={() => setIsBookingModalOpen(false)} className="rounded-xl font-bold text-gray-500 px-6">
                                Refine
                            </Button>
                            <Button onClick={confirmBooking} className="rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 flex items-center gap-2 shadow-lg shadow-sky-100">
                                <Send className="w-4 h-4" /> Finalize Journey
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default PlaceGuides;
