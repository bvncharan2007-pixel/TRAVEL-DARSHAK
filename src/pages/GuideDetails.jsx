import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { MapPin, Globe, Star, Clock, CheckCircle, MessageCircle, ArrowLeft, Send } from 'lucide-react';
import Skeleton from '../components/ui/Skeleton';

const GuideDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [guide, setGuide] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        message: '',
        date: ''
    });
    const [isSent, setIsSent] = useState(false);

    useEffect(() => {
        const foundGuide = storageService.getGuideById(id);
        setGuide(foundGuide);
        setLoading(false);
    }, [id]);

    const handleContactSubmit = (e) => {
        e.preventDefault();
        // Simulate sending message
        console.log('Sending message to guide:', guide.name, contactForm);

        // Show success state
        setIsSent(true);

        // Reset after 2 seconds
        setTimeout(() => {
            setIsSent(false);
            setIsContactModalOpen(false);
            setContactForm({ name: '', email: '', message: '', date: '' });
        }, 2000);
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
                <div className="h-64 bg-gray-200 rounded-2xl w-full" />
                <div className="flex gap-6">
                    <div className="w-32 h-32 bg-gray-200 rounded-2xl -mt-16 ml-8 border-4 border-white" />
                    <div className="flex-1 space-y-4 pt-4">
                        <div className="h-8 bg-gray-200 rounded w-1/3" />
                        <div className="h-4 bg-gray-200 rounded w-1/4" />
                    </div>
                </div>
                <div className="h-40 bg-gray-200 rounded-2xl w-full" />
            </div>
        );
    }
    if (!guide) return <div className="p-8 text-center">Guide not found</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Button variant="ghost" onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 mb-4">
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Button>

            {/* Header / Hero */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="h-32 bg-sky-100 w-full"></div>
                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-12 mb-6">
                        <div className="w-32 h-32 bg-white rounded-2xl p-1 shadow-md">
                            <div className="w-full h-full bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center">
                                {guide.image ? (
                                    <img src={guide.image} alt={guide.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-4xl text-gray-400 font-bold">{guide.name.charAt(0)}</span>
                                )}
                            </div>
                        </div>
                        <div className="flex gap-2 mb-2">
                            <Button onClick={() => setIsContactModalOpen(true)} className="flex items-center gap-2">
                                <MessageCircle className="w-4 h-4" /> Contact Guide
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                                {guide.name}
                                {guide.isVerified && <CheckCircle className="w-6 h-6 text-green-500" />}
                            </h1>
                            <p className="text-gray-500 flex items-center gap-2 mt-1">
                                <MapPin className="w-4 h-4" /> {guide.location}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 border-y border-gray-100 py-4">
                            <div className="flex items-center gap-2">
                                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                <span className="font-bold text-gray-900">{guide.rating}</span>
                                <span className="text-gray-500">({guide.reviews} reviews)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-gray-400" />
                                <span className="text-gray-700">{guide.experience} Exp.</span>
                            </div>
                            {guide.availableForHosting && (
                                <div className="flex items-center gap-2">
                                    <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full text-sm font-medium">
                                        🏠 Available for Hosting
                                    </span>
                                </div>
                            )}
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">About</h3>
                            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                                {guide.bio}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Languages</h3>
                            <div className="flex flex-wrap gap-2">
                                {(Array.isArray(guide.languages) ? guide.languages : guide.languages.split(',')).map((lang, i) => (
                                    <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                                        {lang}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Modal */}
            <Modal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
                title={`Contact ${guide.name}`}
            >
                {isSent ? (
                    <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                            <CheckCircle className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Message Sent!</h3>
                            <p className="text-gray-500">Your inquiry has been sent to {guide.name}.</p>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                        <Input
                            label="Your Name"
                            placeholder="John Doe"
                            required
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        />
                        <Input
                            label="Your Email"
                            type="email"
                            placeholder="john@example.com"
                            required
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        />
                        <Input
                            label="Preferred Date"
                            type="date"
                            required
                            value={contactForm.date}
                            onChange={(e) => setContactForm({ ...contactForm, date: e.target.value })}
                        />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none min-h-[100px]"
                                placeholder={`Hi ${guide.name}, I'm interested in a tour...`}
                                required
                                value={contactForm.message}
                                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                            />
                        </div>
                        <Button type="submit" className="w-full flex items-center justify-center gap-2">
                            <Send className="w-4 h-4" /> Send Message
                        </Button>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default GuideDetails;
