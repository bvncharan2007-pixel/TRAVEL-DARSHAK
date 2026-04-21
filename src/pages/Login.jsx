
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import GoogleAccountChooser from '../components/ui/GoogleAccountChooser';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
    const { login, googleAuth } = useAuth();
    const navigate = useNavigate();

    const handleGoogleSelect = async (account) => {
        setIsGoogleModalOpen(false);
        setLoading(true);
        setError('');
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            const result = googleAuth('tourist', account.email, account.name); 
            if (result.success) {
                const user = JSON.parse(localStorage.getItem('travel_darshak_current_user')) || { role: 'tourist' };
                navigate(`/${user.role}-dashboard`);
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

        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));

            const result = login(formData.email, formData.password);
            if (result.success) {
                // Redirect based on role is handled in the component or we can fetch user here
                // But login updates context synchronous in our mock, so we can check user there?
                // Actually login doesn't return user object in my implementation, just success. 
                // Let's rely on the updated state or just redirect to home and let the protected route handle it, 
                // or helper to redirect.
                // For now, simple redirect to home, or dashboard if we can access user.
                // Since setState is async, we might not have user immediately in this closure. 
                // Best to just navigate to '/' and let the home page or a Redirect component handle it.
                // Or better, let's navigate to the dashboard of the logged in user.

                // Quick fix: get user from storage directly effectively since it's sync
                const user = JSON.parse(localStorage.getItem('travel_darshak_current_user'));
                if (user) {
                    navigate(`/${user.role}-dashboard`);
                } else {
                    navigate('/');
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

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
            <Card className="w-full max-w-md mx-auto">
                <CardHeader>
                    <CardTitle className="text-2xl text-center text-sky-600">Welcome Back</CardTitle>
                    <p className="text-center text-gray-500">Login to continue to Travel Darshak</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                                {error}
                            </div>
                        )}
                        <Input
                            label="Email Address"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <Button type="submit" className="w-full" isLoading={loading}>
                            Sign In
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
                            Sign in with Google
                        </button>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center text-sm">
                    <span className="text-gray-500">Don't have an account? </span>
                    <Link to="/register" className="ml-1 text-sky-600 font-medium hover:underline">
                        Sign up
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

export default Login;
