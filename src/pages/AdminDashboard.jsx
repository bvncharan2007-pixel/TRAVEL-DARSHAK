import { useState, useEffect } from 'react';
import { storageService } from '../services/storage';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { CheckCircle, Users, Calendar, TrendingUp, ShieldCheck } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const AdminDashboard = () => {
    const { addToast } = useToast();
    const [guides, setGuides] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [refresh, setRefresh] = useState(0);
    const [activeTab, setActiveTab] = useState('guides'); // 'guides' or 'bookings'

    useEffect(() => {
        const allGuides = storageService.getGuides();
        const sortedGuides = allGuides.sort((a, b) => (a.isVerified === b.isVerified) ? 0 : a.isVerified ? 1 : -1);
        setGuides(sortedGuides);

        const allBookings = storageService.getBookings();
        setBookings(allBookings);
    }, [refresh]);

    const handleVerify = (guideId) => {
        const allGuides = storageService.getGuides();
        const index = allGuides.findIndex(g => g.id === guideId);
        if (index !== -1) {
            allGuides[index].isVerified = true;
            localStorage.setItem('travel_darshak_guides', JSON.stringify(allGuides));
            setRefresh(prev => prev + 1);
            addToast('Guide verified successfully', 'success');
        }
    };

    const handleReject = (guideId) => {
        const allGuides = storageService.getGuides();
        const index = allGuides.findIndex(g => g.id === guideId);
        if (index !== -1) {
            allGuides[index].isVerified = false;
            localStorage.setItem('travel_darshak_guides', JSON.stringify(allGuides));
            setRefresh(prev => prev + 1);
            addToast('Guide verification revoked', 'warning');
        }
    };

    // Calculate Stats
    const totalGuides = guides.length;
    const verifiedGuides = guides.filter(g => g.isVerified).length;
    const totalBookings = bookings.length;
    const activeBookings = bookings.filter(b => ['ACCEPTED', 'PLANNING', 'PAYMENT'].includes(b.status)).length;
    const completedBookings = bookings.filter(b => b.status === 'COMPLETED').length;
    const totalRevenue = completedBookings * 150; // Approximating platform fee

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <p className="text-gray-500">Platform overview and management</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-sky-100 text-sky-600 rounded-full">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Guides</p>
                            <h3 className="text-2xl font-bold text-gray-900">{totalGuides}</h3>
                            <p className="text-xs text-green-600 font-medium">{verifiedGuides} Verified</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
                            <Calendar className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Bookings</p>
                            <h3 className="text-2xl font-bold text-gray-900">{totalBookings}</h3>
                            <p className="text-xs text-gray-500 font-medium">{activeBookings} Active</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-full">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Revenue</p>
                            <h3 className="text-2xl font-bold text-gray-900">₹{totalRevenue.toLocaleString()}</h3>
                            <p className="text-xs text-gray-500 font-medium">+12% from last month</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Pending Review</p>
                            <h3 className="text-2xl font-bold text-gray-900">{totalGuides - verifiedGuides}</h3>
                            <p className="text-xs text-orange-600 font-medium">Action Required</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
                <button
                    onClick={() => setActiveTab('guides')}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'guides' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Guide Management
                </button>
                <button
                    onClick={() => setActiveTab('bookings')}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'bookings' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    All Bookings
                </button>
            </div>

            {/* Content Area */}
            {activeTab === 'guides' ? (
                <div className="grid gap-6">
                    {guides.map((guide) => (
                        <Card key={guide.id} className="flex flex-col md:flex-row p-6 items-start md:items-center gap-6">
                            <div className="w-20 h-20 bg-sky-100 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden">
                                {guide.image ? (
                                    <img src={guide.image} alt={guide.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-sky-600 text-xl font-bold">{guide.name.charAt(0)}</span>
                                )}
                            </div>

                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-lg font-bold">{guide.name}</h3>
                                    {guide.isVerified ? (
                                        <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 uppercase tracking-wide">
                                            Verified
                                        </span>
                                    ) : (
                                        <span className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                                            Pending
                                        </span>
                                    )}
                                </div>
                                <div className="text-sm text-gray-600 flex gap-4">
                                    <span>{guide.location}</span>
                                    <span>•</span>
                                    <span>{guide.experience} Exp</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                {!guide.isVerified ? (
                                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleVerify(guide.id)}>
                                        Approve Guide
                                    </Button>
                                ) : (
                                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 border-red-200 hover:bg-red-50" onClick={() => handleReject(guide.id)}>
                                        Revoke Status
                                    </Button>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 border-b border-gray-200 font-bold text-gray-900">
                            <tr>
                                <th className="p-4">Date</th>
                                <th className="p-4">Tourist</th>
                                <th className="p-4">Guide</th>
                                <th className="p-4">Place</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings.length > 0 ? bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50/50">
                                    <td className="p-4">{new Date(booking.date).toLocaleDateString()}</td>
                                    <td className="p-4 font-medium text-gray-900">{booking.touristName}</td>
                                    <td className="p-4">{booking.guideName}</td>
                                    <td className="p-4">{booking.placeName}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${booking.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                            booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-sky-100 text-sky-700'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right font-medium">
                                        {booking.status === 'COMPLETED' ? '₹2,650' : '-'}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-gray-400">No bookings found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
