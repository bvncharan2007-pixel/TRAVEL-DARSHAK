
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { CheckCircle, AlertCircle, Clock, Edit2, Save, X } from 'lucide-react';

import { useToast } from '../context/ToastContext';

const GuideDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [profile, setProfile] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        if (user) {
            const guideProfile = storageService.getGuideByUserId(user.id);
            setProfile(guideProfile);
            setFormData(guideProfile || {});

            // Fetch bookings
            const allBookings = storageService.getBookings();
            const myBookings = allBookings.filter(b => b.guideId === guideProfile?.id);
            setBookings(myBookings.sort((a, b) => new Date(b.date) - new Date(a.date)));
        }
    }, [user]);

    const handleSave = () => {
        const updatedProfile = storageService.updateGuideProfile(user.id, formData);
        setProfile(updatedProfile);
        setIsEditing(false);
        addToast('Profile updated successfully', 'success');
    };

    const handleCancel = () => {
        setFormData(profile);
        setIsEditing(false);
    };

    const handleBookingStatus = (bookingId, status) => {
        storageService.updateBookingStatus(bookingId, status);
        // Refresh bookings
        const allBookings = storageService.getBookings();
        const myBookings = allBookings.filter(b => b.guideId === profile?.id);
        setBookings(myBookings.sort((a, b) => new Date(b.date) - new Date(a.date)));

        if (status === 'ACCEPTED') {
            addToast('Booking accepted! Start planning now.', 'success');
        } else if (status === 'REJECTED') {
            addToast('Booking request rejected.', 'info');
        }
    };

    if (!profile) {
        return <div className="p-8 text-center text-gray-500">Loading profile...</div>;
    }

    const pendingBookings = bookings.filter(b => b.status === 'PENDING');
    const activeBookings = bookings.filter(b => ['ACCEPTED', 'PLANNING'].includes(b.status));

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center gap-6 relative">
                <div className="w-24 h-24 bg-sky-100 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden">
                    {formData.image ? (
                        <img src={formData.image} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-sky-600 text-3xl font-bold">{user.name.charAt(0)}</div>
                    )}
                </div>

                <div className="flex-1 space-y-2 w-full">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}</h1>
                            <div className="flex flex-wrap items-center gap-2 mt-2">
                                {profile.isVerified ? (
                                    <span className="flex items-center gap-1 text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full text-sm">
                                        <CheckCircle className="w-4 h-4" /> Verified Guide
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1 text-yellow-600 font-medium bg-yellow-50 px-3 py-1 rounded-full text-sm">
                                        <Clock className="w-4 h-4" /> Verification Pending
                                    </span>
                                )}
                                {formData.availableForHosting && (
                                    <span className="flex items-center gap-1 text-purple-600 font-medium bg-purple-50 px-3 py-1 rounded-full text-sm">
                                        🏠 Hosts Guests
                                    </span>
                                )}
                            </div>
                        </div>
                        {!isEditing ? (
                            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="flex items-center gap-2">
                                <Edit2 className="w-4 h-4" /> Edit Profile
                            </Button>
                        ) : (
                            <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={handleCancel} className="text-gray-500">
                                    <X className="w-4 h-4" /> Cancel
                                </Button>
                                <Button size="sm" onClick={handleSave} className="bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-100 text-white flex items-center gap-2">
                                    <Save className="w-4 h-4" /> Save
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Booking Requests */}
            {pendingBookings.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">New Requests</h2>
                    <div className="grid gap-4">
                        {pendingBookings.map(booking => (
                            <Card key={booking.id} className="border-l-4 border-l-yellow-500">
                                <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                                    <div>
                                        <h3 className="font-bold text-lg">{booking.touristName} wants to explore {booking.placeName}</h3>
                                        <p className="text-gray-600 text-sm">Requested Date: {new Date(booking.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" className="text-red-500 hover:bg-red-50" onClick={() => handleBookingStatus(booking.id, 'REJECTED')}>Reject</Button>
                                        <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleBookingStatus(booking.id, 'ACCEPTED')}>Accept & Start Journey</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Upcoming Journeys */}
            {activeBookings.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">Upcoming Journeys</h2>
                    <div className="grid gap-4">
                        {activeBookings.map(booking => (
                            <Card key={booking.id} className="border-l-4 border-l-green-500">
                                <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                                    <div>
                                        <h3 className="font-bold text-lg">{booking.touristName} - {booking.placeName}</h3>
                                        <p className="text-gray-600 text-sm">Status: <span className="font-semibold text-green-600">{booking.status}</span></p>
                                    </div>
                                    <Button variant="outline" onClick={() => navigate(`/journey/${booking.id}`)}>View Itinerary</Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Left Column: Profile Details */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {isEditing ? (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                                        <textarea
                                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500 min-h-[100px]"
                                            value={formData.bio || ''}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            placeholder="Tell tourists about yourself..."
                                        />
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <Input
                                            label="Location"
                                            value={formData.location || ''}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        />
                                        <Input
                                            label="Experience"
                                            value={formData.experience || ''}
                                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Languages (comma separated)</label>
                                        <Input
                                            value={Array.isArray(formData.languages) ? formData.languages.join(', ') : formData.languages || ''}
                                            onChange={(e) => setFormData({ ...formData, languages: e.target.value.split(',').map(s => s.trim()) })}
                                            placeholder="English, Spanish, French"
                                        />
                                    </div>
                                    <div>
                                        <Input
                                            label="Profile Image URL"
                                            value={formData.image || ''}
                                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                            placeholder="https://example.com/my-photo.jpg"
                                        />
                                    </div>
                                    <div className="flex items-center gap-2 mt-2">
                                        <input
                                            type="checkbox"
                                            id="hosting"
                                            checked={formData.availableForHosting || false}
                                            onChange={(e) => setFormData({ ...formData, availableForHosting: e.target.checked })}
                                            className="rounded text-sky-500 focus:ring-sky-500 h-4 w-4"
                                        />
                                        <label htmlFor="hosting" className="text-sm text-gray-700 font-medium">Available for Hosting / Accommodation</label>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Bio</h3>
                                        <p className="text-gray-700 mt-1">{profile.bio || "No bio added yet."}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Location</h3>
                                            <p className="text-gray-900">{profile.location || "Not specified"}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Experience</h3>
                                            <p className="text-gray-900">{profile.experience || "Not specified"}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Languages</h3>
                                        <div className="flex flex-wrap gap-2 mt-1">
                                            {Array.isArray(profile.languages) && profile.languages.length > 0 ? (
                                                profile.languages.map((lang, i) => (
                                                    <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-sm">{lang}</span>
                                                ))
                                            ) : (
                                                <span className="text-gray-400 italic">No languages listed</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Status & Stats */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Status & Stats</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!profile.isVerified && (
                                <div className="bg-sky-50 text-sky-800 p-4 rounded-lg flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                    <p className="text-sm">
                                        Your profile is under review. Complete your profile to speed up verification.
                                    </p>
                                </div>
                            )}
                            <div className="grid grid-cols-2 gap-4 text-center mt-4">
                                <div className="p-3 bg-sky-50 rounded-xl">
                                    <div className="text-xl font-bold text-sky-600">{profile.reviews || 0}</div>
                                    <div className="text-xs text-gray-500">Reviews</div>
                                </div>
                                <div className="p-3 bg-sky-50 rounded-xl">
                                    <div className="text-xl font-bold text-sky-600">{profile.rating || 0}</div>
                                    <div className="text-xs text-gray-500">Avg Rating</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default GuideDashboard;
