import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { storageService } from '../services/storage';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { CheckCircle, CreditCard, Plus, Trash2, ArrowLeft } from 'lucide-react';
import Modal from '../components/ui/Modal';

import { useToast } from '../context/ToastContext';
import Skeleton from '../components/ui/Skeleton';

const GUIDE_FEE = 2500;
const PLATFORM_FEE = 150;
const TOTAL_AMOUNT = GUIDE_FEE + PLATFORM_FEE;

const JourneyPage = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addToast } = useToast();
    const [booking, setBooking] = useState(null);
    const [places, setPlaces] = useState([]);
    const [availablePlaces, setAvailablePlaces] = useState([]);
    const [itinerary, setItinerary] = useState([]);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [paymentProcessing, setPaymentProcessing] = useState(false);
    const [guideContact, setGuideContact] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const allBookings = storageService.getBookings();
        const currentBooking = allBookings.find(b => b.id === bookingId);

        if (currentBooking) {
            setBooking(currentBooking);
            setItinerary(currentBooking.itinerary || []);

            // Fetch all places to suggest
            const allPlaces = storageService.getPlaces();
            setAvailablePlaces(allPlaces);

            // Fetch guide contact info if tourist
            const currentUser = storageService.getCurrentUser();
            if (currentUser && currentUser.role === 'tourist') {
                const guideProfile = storageService.getGuideById(currentBooking.guideId);
                if (guideProfile) {
                    const allUsers = storageService.getUsers();
                    const guideUser = allUsers.find(u => u.id === guideProfile.userId);
                    if (guideUser) {
                        setGuideContact({ email: guideUser.email, phone: guideUser.phone || '+91 9988776655' });
                    }
                }
            }
        }
        setLoading(false);
    }, [bookingId]);

    const addToItinerary = (place) => {
        if (itinerary.find(i => i.id === place.id)) return;

        const newItinerary = [...itinerary, place];
        setItinerary(newItinerary);

        // Update booking in storage
        updateBookingItinerary(newItinerary);
        addToast(`${place.name} added to plan`, 'success');
    };

    const removeFromItinerary = (placeId) => {
        const newItinerary = itinerary.filter(i => i.id !== placeId);
        setItinerary(newItinerary);
        updateBookingItinerary(newItinerary);
        addToast('Place removed from plan', 'info');
    };

    const updateBookingItinerary = (newItinerary) => {
        const allBookings = storageService.getBookings();
        const index = allBookings.findIndex(b => b.id === bookingId);
        if (index !== -1) {
            allBookings[index].itinerary = newItinerary;
            localStorage.setItem('travel_darshak_bookings', JSON.stringify(allBookings));
            setBooking({ ...allBookings[index] });
        }
    };

    const confirmItinerary = () => {
        storageService.updateBookingStatus(bookingId, 'PAYMENT');
        setBooking({ ...booking, status: 'PAYMENT' });
        addToast('Itinerary confirmed! Payment requested.', 'success');
    };

    const handlePayment = () => {
        setPaymentProcessing(true);
        setTimeout(() => {
            setPaymentProcessing(false);
            storageService.updateBookingStatus(bookingId, 'COMPLETED');
            setBooking({ ...booking, status: 'COMPLETED' });
            setIsPaymentModalOpen(false);
            addToast('Payment successful! Journey is ready.', 'success');
        }, 2000);
    };

    if (loading) {
        return (
            <div className="space-y-8 max-w-5xl mx-auto animate-pulse">
                <div className="h-24 bg-gray-200 rounded-2xl w-full" />
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 h-96 bg-gray-200 rounded-xl" />
                    <div className="h-96 bg-gray-200 rounded-xl" />
                </div>
            </div>
        );
    }
    if (!booking) return <div className="p-8 text-center">Journey not found</div>;

    const isGuide = user.role === 'guide';
    const isTourist = user.role === 'tourist';
    const isPlanning = booking.status === 'PLANNING' || booking.status === 'ACCEPTED';
    const isPayment = booking.status === 'PAYMENT';
    const isCompleted = booking.status === 'COMPLETED';

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <Button variant="ghost" onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600">
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Button>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Journey to {booking.placeName}</h1>
                    <p className="text-gray-500">
                        {isGuide ? `Tourist: ${booking.touristName}` : `Guide: ${booking.guideName}`}
                    </p>
                </div>
                <div className="px-4 py-2 rounded-full bg-sky-50 text-sky-700 font-bold text-sm uppercase tracking-wide">
                    {booking.status}
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Itinerary Column */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Itinerary Plan</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {itinerary.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">No places added yet. {isTourist ? "Start adding places!" : "Waiting for tourist to add places."}</p>
                            ) : (
                                <div className="space-y-3">
                                    {itinerary.map((place, index) => (
                                        <div key={place.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="w-6 h-6 bg-sky-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                                    {index + 1}
                                                </div>
                                                <span className="font-medium text-gray-900">{place.name}</span>
                                            </div>
                                            {isPlanning && isTourist && (
                                                <button onClick={() => removeFromItinerary(place.id)} className="text-red-400 hover:text-red-600">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {isPlanning && isGuide && (
                                <div className="pt-4 border-t border-gray-100">
                                    <Button className="w-full bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-100" onClick={confirmItinerary}>
                                        Confirm Itinerary & Request Payment
                                    </Button>
                                    <p className="text-xs text-gray-500 text-center mt-2">Only confirm once the plan is finalized with the tourist.</p>
                                </div>
                            )}

                            {isPayment && isTourist && (
                                <div className="pt-4 border-t border-gray-100">
                                    <Button className="w-full bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-100 flex items-center justify-center gap-2" onClick={() => setIsPaymentModalOpen(true)}>
                                        <CreditCard className="w-4 h-4" /> Pay Now
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Suggestions (Only visible to Tourist during Planning) */}
                    {isPlanning && isTourist && (
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold text-gray-900">Suggested Places</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {availablePlaces.filter(p => !itinerary.find(i => i.id === p.id)).map(place => (
                                    <div key={place.id} className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex gap-3 overflow-hidden group hover:border-sky-500 transition-colors cursor-pointer" onClick={() => addToItinerary(place)}>
                                        <div className="w-20 h-20 bg-gray-50 rounded-lg flex-shrink-0 overflow-hidden">
                                            <img src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex flex-col justify-center flex-1">
                                            <h4 className="font-bold text-gray-900 line-clamp-1">{place.name}</h4>
                                            <p className="text-xs text-gray-500 line-clamp-2 mt-1">{place.description}</p>
                                            <div className="mt-2 text-sky-600 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                                <Plus className="w-3 h-3" /> Add to Plan
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Status Column */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Journey Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6 relative">
                                {/* Timeline */}
                                <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-100"></div>

                                <div className="relative pl-10">
                                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center ring-4 ring-white">
                                        <CheckCircle className="w-4 h-4" />
                                    </div>
                                    <h4 className="font-bold text-gray-900">Request Accepted</h4>
                                    <p className="text-sm text-gray-500">Guide accepted your request.</p>
                                </div>

                                <div className="relative pl-10">
                                    <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-white ${itinerary.length > 0 ? 'bg-sky-100 text-sky-600' : 'bg-sky-50 text-sky-500'}`}>
                                        {itinerary.length > 0 ? <CheckCircle className="w-4 h-4" /> : <div className="w-2 h-2 bg-sky-500 rounded-full" />}
                                    </div>
                                    <h4 className="font-bold text-gray-900">Start Journey</h4>
                                    <p className="text-sm text-gray-500">Customize your itinerary.</p>
                                </div>

                                <div className="relative pl-10">
                                    <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-white ${isPayment || isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                        {isPayment || isCompleted ? <CheckCircle className="w-4 h-4" /> : <div className="w-2 h-2 bg-gray-300 rounded-full" />}
                                    </div>
                                    <h4 className={`font-bold ${isPayment || isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>Payment</h4>
                                    <p className="text-sm text-gray-500">Confirm and pay balance.</p>
                                </div>

                                <div className="relative pl-10">
                                    <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-white ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                        {isCompleted ? <CheckCircle className="w-4 h-4" /> : <div className="w-2 h-2 bg-gray-300 rounded-full" />}
                                    </div>
                                    <h4 className={`font-bold ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>Ready to Go</h4>
                                    <p className="text-sm text-gray-500">Enjoy your trip!</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Guide Contact Details for Tourist */}
                    {isTourist && guideContact && (
                        <Card className="border-sky-100 bg-sky-50/50">
                            <CardHeader>
                                <CardTitle className="text-lg">Your Guide's Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Email Address</span>
                                    <a href={`mailto:${guideContact.email}`} className="text-sky-600 font-bold hover:underline">{guideContact.email}</a>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Phone Number</span>
                                    <a href={`tel:${guideContact.phone}`} className="text-sky-600 font-bold hover:underline">{guideContact.phone}</a>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            {/* Payment Modal */}
            <Modal
                isOpen={isPaymentModalOpen}
                onClose={() => !paymentProcessing && setIsPaymentModalOpen(false)}
                title="Secure Payment"
            >
                {paymentProcessing ? (
                    <div className="py-12 text-center">
                        <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-lg font-bold text-gray-900">Processing Payment...</p>
                        <p className="text-gray-500">Please do not close this window.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-600">Guide Fee</span>
                                <span className="font-bold text-gray-900">₹{GUIDE_FEE.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-600">Platform Fee</span>
                                <span className="font-bold text-gray-900">₹{PLATFORM_FEE.toLocaleString()}</span>
                            </div>
                            <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between items-center">
                                <span className="font-bold text-lg text-gray-900">Total</span>
                                <span className="font-bold text-lg text-sky-600">₹{TOTAL_AMOUNT.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 border border-gray-200 rounded-lg flex items-center gap-3 cursor-pointer hover:border-sky-500 bg-white">
                                <CreditCard className="w-6 h-6 text-gray-600" />
                                <div>
                                    <p className="font-bold text-gray-900">Credit / Debit Card</p>
                                    <p className="text-xs text-gray-500">Visa, Mastercard, RuPay</p>
                                </div>
                            </div>
                            <div className="p-4 border border-gray-200 rounded-lg flex items-center gap-3 cursor-pointer hover:border-sky-500 bg-white">
                                <div className="w-6 h-6 bg-sky-900 text-white rounded flex items-center justify-center text-[10px] font-bold">UPI</div>
                                <div>
                                    <p className="font-bold text-gray-900">UPI</p>
                                    <p className="text-xs text-gray-500">GPay, PhonePe, Paytm</p>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full h-12 text-lg" onClick={handlePayment}>
                            Pay ₹{TOTAL_AMOUNT.toLocaleString()}
                        </Button>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default JourneyPage;
