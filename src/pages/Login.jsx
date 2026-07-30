
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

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
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center text-sm">
                    <span className="text-gray-500">Don't have an account? </span>
                    <Link to="/register" className="ml-1 text-sky-600 font-medium hover:underline">
                        Sign up
                    </Link>
                </CardFooter>
            </Card>

        </div>
    );
};

export default Login;
