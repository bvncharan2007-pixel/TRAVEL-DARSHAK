
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { storageService } from '../services/storage';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';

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
    const { register } = useAuth();
    const navigate = useNavigate();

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
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center text-sm">
                    <span className="text-gray-500">Already have an account? </span>
                    <Link to="/login" className="ml-1 text-sky-600 font-medium hover:underline">
                        Log in
                    </Link>
                </CardFooter>
            </Card>

        </div>
    );
};

export default Register;
