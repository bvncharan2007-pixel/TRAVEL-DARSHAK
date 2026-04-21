import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { storageService } from '../services/storage';
import { useToast } from '../context/ToastContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { User, Mail, Phone, Globe, MapPin, Camera, Edit2, Save, X } from 'lucide-react';

const TouristProfile = () => {
    const { user, login } = useAuth(); // login used to update session
    const { addToast } = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
        phone: '',
        language: '',
        bio: '',
        image: ''
    });
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                language: user.language || '',
                bio: user.bio || '',
                image: user.image || ''
            });

            const allBookings = storageService.getBookings();
            const myBookings = allBookings.filter(b => b.touristId === user.id);
            setBookings(myBookings.sort((a, b) => new Date(b.date) - new Date(a.date)));
        }
    }, [user]);

    const handleSave = () => {
        const updatedUser = storageService.updateUser({
            id: user.id,
            ...profileData
        });

        if (updatedUser) {
            // Update auth context by "re-logging in" with new data, or we could expose a cleaner update method
            // For now, relies on storageService updating session, but AuthContext might need a refresh.
            // A simple page reload or re-fetch would work, but let's try to be reactive if possible.
            // As a quick fix, we can trigger a window reload or just assume success visually.
            addToast('Profile updated successfully', 'success');
            setIsEditing(false);
            window.location.reload(); // Simple way to refresh app state
        } else {
            addToast('Failed to update profile', 'error');
        }
    };

    const handleCancel = () => {
        setProfileData({
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
            language: user.language || '',
            bio: user.bio || '',
            image: user.image || ''
        });
        setIsEditing(false);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Left Column: Profile Card */}
                <div className="md:col-span-1">
                    <Card className="text-center overflow-hidden">
                        <div className="h-32 bg-gradient-to-br from-blue-400 to-purple-500 relative">
                            {isEditing && (
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-white text-xs">
                                    Cover Image
                                </div>
                            )}
                        </div>
                        <div className="px-6 pb-6 relative">
                            <div className="w-24 h-24 bg-white rounded-full p-1 mx-auto -mt-12 shadow-md relative group">
                                <div className="w-full h-full bg-gray-200 rounded-full overflow-hidden flex items-center justify-center">
                                    {profileData.image ? (
                                        <img src={profileData.image} alt={profileData.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-10 h-10 text-gray-400" />
                                    )}
                                </div>
                                {isEditing && (
                                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                        <Camera className="w-6 h-6" />
                                    </div>
                                )}
                            </div>

                            <h2 className="text-xl font-bold mt-4 text-gray-900">{user?.name}</h2>
                            <p className="text-sm text-gray-500 mb-4">{user?.role}</p>

                            {!isEditing ? (
                                <Button className="w-full" onClick={() => setIsEditing(true)}>
                                    <Edit2 className="w-4 h-4 mr-2" /> Edit Profile
                                </Button>
                            ) : (
                                <div className="flex gap-2">
                                    <Button className="flex-1 bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-100" onClick={handleSave}>
                                        <Save className="w-4 h-4 mr-1" /> Save
                                    </Button>
                                    <Button variant="outline" className="flex-1" onClick={handleCancel}>
                                        <X className="w-4 h-4 mr-1" /> Cancel
                                    </Button>
                                </div>
                            )}
                        </div>
                    </Card>

                    <div className="mt-6 space-y-4">
                        <div className="bg-sky-50 p-4 rounded-lg flex items-center justify-between">
                            <span className="text-blue-700 font-medium">Total Journeys</span>
                            <span className="text-2xl font-bold text-blue-800">{bookings.length}</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Details & History */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {isEditing ? (
                                <>
                                    <Input
                                        label="Full Name"
                                        value={profileData.name}
                                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                    />
                                    <Input
                                        label="Phone Number"
                                        value={profileData.phone}
                                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                        placeholder="+91 9876543210"
                                    />
                                    <Input
                                        label="Preferred Language"
                                        value={profileData.language}
                                        onChange={(e) => setProfileData({ ...profileData, language: e.target.value })}
                                        placeholder="English, Hindi, etc."
                                    />
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image URL</label>
                                        <Input
                                            value={profileData.image}
                                            onChange={(e) => setProfileData({ ...profileData, image: e.target.value })}
                                            placeholder="https://example.com/photo.jpg"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                                        <textarea
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none min-h-[100px]"
                                            value={profileData.bio}
                                            onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                                            placeholder="Tell us about your travel interests..."
                                        />
                                    </div>
                                </>
                            ) : (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-gray-700 border-b border-gray-100 pb-3">
                                        <Mail className="w-5 h-5 text-gray-400" />
                                        <span>{profileData.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-700 border-b border-gray-100 pb-3">
                                        <Phone className="w-5 h-5 text-gray-400" />
                                        <span>{profileData.phone || 'No phone number added'}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-700 border-b border-gray-100 pb-3">
                                        <Globe className="w-5 h-5 text-gray-400" />
                                        <span>{profileData.language || 'No language preference'}</span>
                                    </div>
                                    <div className="pt-2">
                                        <h4 className="text-sm font-bold text-gray-900 mb-1">Bio</h4>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {profileData.bio || 'No bio added yet.'}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Travel History</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {bookings.length > 0 ? (
                                <div className="space-y-4">
                                    {bookings.map((booking) => (
                                        <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                                            <div>
                                                <h4 className="font-bold text-gray-900">{booking.placeName}</h4>
                                                <p className="text-xs text-gray-500">
                                                    {new Date(booking.date).toLocaleDateString()} • Guide: {booking.guideName}
                                                </p>
                                            </div>
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${booking.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                                booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-sky-100 text-sky-700'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-6 text-gray-500">
                                    No trips yet. Start exploring!
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default TouristProfile;
