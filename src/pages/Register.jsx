
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { storageService } from '../services/storage';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import GoogleAccountChooser from '../components/ui/GoogleAccountChooser';

const Register = () => {
    const [role, setRole] = useState('tourist');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        // Guide specific fields
        languages: '',
        experience: '',
        location: '',
        bio: '',
        accommodation: false,
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
    const { register, googleAuth } = useAuth();
    const navigate = useNavigate();

    const handleGoogleSelect = async (account) => {
        setIsGoogleModalOpen(false);
        setLoading(true);
        setError('');
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            const result = googleAuth(role, account.email, account.name);
            if (result.success) {
                if (result.isNewUser && role === 'guide') {
                    navigate('/complete-profile');
                } else {
                    navigate(`/${role}-dashboard`);
                }
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords don't match");
            setLoading(false);
            return;
        }

        if (role === 'guide') {
            if (!formData.languages.toLowerCase().includes('english')) {
                setError("English is compulsory for guides.");
                setLoading(false);
                return;
            }
            const langCount = formData.languages.split(',').filter(l => l.trim().length > 0).length;
            if (langCount < 3) {
                setError("Guides must speak at least three languages.");
                setLoading(false);
                return;
            }
        }

        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));

            const userData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: role,
            };

            const result = register(userData);

            if (result.success) {
                // If guide, save extra profile details
                if (role === 'guide') {
                    // we need the user id, but register auto-logins us in context.
                    // mock implementation of register returns success boolean, but also triggers login.
                    // let's get the current user from storage to get the ID
                    const currentUser = storageService.findUserByEmail(userData.email);

                    const guideProfile = {
                        id: Date.now().toString(),
                        userId: currentUser.id,
                        name: currentUser.name,
                        languages: formData.languages.split(',').map(l => l.trim()),
                        experience: formData.experience,
                        location: formData.location,
                        bio: formData.bio,
                        isVerified: false, // Default to false
                        availableForHosting: formData.accommodation,
                        rating: 0,
                        reviews: 0,
                        image: 'https://via.placeholder.com/150'
                    };
                    storageService.saveGuide(guideProfile);
                }

                navigate(`/${role}-dashboard`);
            } else {
                setError(result.error);
            }
        } catch (err) {
            console.error(err);
            setError('An unexpected error occurred: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center py-12 min-h-[calc(100vh-4rem)]">
            <Card className="w-full max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle className="text-2xl text-center text-sky-600">Create an Account</CardTitle>
                    <p className="text-center text-gray-500">Join Travel Darshak as a {role === 'tourist' ? 'Tourist' : 'Guide'}</p>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-center mb-6">
                        <div className="bg-gray-100 p-1 rounded-lg inline-flex">
                            <button
                                type="button"
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${role === 'tourist' ? 'bg-white text-sky-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            >
                                Tourist
                            </button>
                            <button
                                type="button"
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${role === 'guide' ? 'bg-white text-sky-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                                onClick={() => setRole('guide')}
                            >
                                Guide
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Full Name"
                                name="name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                name="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Password"
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Confirm Password"
                                type="password"
                                name="confirmPassword"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {role === 'guide' && (
                            <div className="space-y-4 border-t border-gray-100 pt-4 mt-4">
                                <h4 className="font-medium text-gray-900">Guide Profile</h4>
                                <Input
                                    label="Languages (Comma separated)"
                                    name="languages"
                                    placeholder="English, Spanish, Hindi (Min 3, English compulsory)"
                                    value={formData.languages}
                                    onChange={handleChange}
                                    required={role === 'guide'}
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        label="Years of Experience"
                                        name="experience"
                                        placeholder="e.g. 5 Years"
                                        value={formData.experience}
                                        onChange={handleChange}
                                        required={role === 'guide'}
                                    />
                                    <Input
                                        label="Location (City, Country)"
                                        name="location"
                                        placeholder="e.g. Mumbai, India"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required={role === 'guide'}
                                    />
                                </div>
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio / About You</label>
                                    <textarea
                                        name="bio"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all placeholder-gray-400"
                                        rows="3"
                                        placeholder="Tell us about your expertise..."
                                        value={formData.bio}
                                        onChange={handleChange}
                                        required={role === 'guide'}
                                    ></textarea>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="accommodation"
                                        name="accommodation"
                                        checked={formData.accommodation}
                                        onChange={(e) => setFormData({ ...formData, accommodation: e.target.checked })}
                                        className="w-4 h-4 text-sky-600 border-gray-300 rounded focus:ring-sky-500"
                                    />
                                    <label htmlFor="accommodation" className="text-sm text-gray-700">
                                        I can provide accommodation & hospitality
                                    </label>
                                </div>
                            </div>
                        )}

                        <Button type="submit" className="w-full mt-6" isLoading={loading}>
                            Create Account
                        </Button>
                        
                        <div className="relative mt-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Or continue with</span>
                            </div>
                        </div>

                        <button 
                            type="button" 
                            onClick={() => setIsGoogleModalOpen(true)}
                            className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
                        >
                            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                <path d="M1 1h22v22H1z" fill="none"/>
                            </svg>
                            Sign up with Google
                        </button>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center text-sm">
                    <span className="text-gray-500">Already have an account? </span>
                    <Link to="/login" className="ml-1 text-sky-600 font-medium hover:underline">
                        Log in
                    </Link>
                </CardFooter>
            </Card>

            <GoogleAccountChooser 
                isOpen={isGoogleModalOpen} 
                onClose={() => setIsGoogleModalOpen(false)} 
                onSelect={handleGoogleSelect} 
            />
        </div>
    );
};

export default Register;
