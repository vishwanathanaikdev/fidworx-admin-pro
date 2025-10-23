"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { login } from '../../../lib/api';
import { Loader2, Eye, EyeOff, Mail, Lock } from 'lucide-react';

// Import the new HOC
import withGuest from '@/components/auth/withGuest';

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({});
    const router = useRouter();

    // Form validation
    const validateForm = () => {
        const errors = {};
        
        if (!email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = 'Please enter a valid email address';
        }
        
        if (!password.trim()) {
            errors.password = 'Password is required';
        } else if (password.length < 3) {
            errors.password = 'Password must be at least 3 characters';
        }
        
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    // Clear field error when user starts typing
    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if (fieldErrors.email) {
            setFieldErrors(prev => ({ ...prev, email: '' }));
        }
        if (error) setError('');
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        if (fieldErrors.password) {
            setFieldErrors(prev => ({ ...prev, password: '' }));
        }
        if (error) setError('');
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        setError('');
        setFieldErrors({});

        try {
            const result = await login(email, password);

            if (result.success) {
                // Direct redirect to dashboard
                router.replace('/dashboard');
            } else {
                setError(result.message || 'Login failed. Please check your credentials and try again.');
                setIsLoading(false);
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
            <Card className="w-full max-w-md shadow-xl border-0">
                <CardHeader className="space-y-1 pb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <Lock className="h-6 w-6 text-white" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-center text-gray-900">
                        Welcome Back
                    </CardTitle>
                    <p className="text-center text-gray-600 text-sm">
                        Please sign in to your account
                    </p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Email Field */}
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                Email Address
                            </Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                    value={email}
                                    onChange={handleEmailChange}
                                    disabled={isLoading}
                                    className={`pl-10 h-11 transition-colors ${
                                        fieldErrors.email 
                                            ? 'border-red-500 focus:border-red-500' 
                                            : 'focus:border-blue-500'
                                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                />
                            </div>
                            {fieldErrors.email && (
                                <p className="text-sm text-red-500 flex items-center">
                                    <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                                    {fieldErrors.email}
                                </p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                                Password
                            </Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    required
                                    value={password}
                                    onChange={handlePasswordChange}
                                    disabled={isLoading}
                                    className={`pl-10 pr-10 h-11 transition-colors ${
                                        fieldErrors.password 
                                            ? 'border-red-500 focus:border-red-500' 
                                            : 'focus:border-blue-500'
                                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    disabled={isLoading}
                                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {fieldErrors.password && (
                                <p className="text-sm text-red-500 flex items-center">
                                    <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                                    {fieldErrors.password}
                                </p>
                            )}
                        </div>

                        {/* General Error Message */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                <p className="text-sm text-red-700 flex items-center">
                                    <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* Submit Button with Inline Loading */}
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-11 text-base font-medium transition-all duration-200 disabled:opacity-75 disabled:cursor-not-allowed"
                            style={{ 
                                backgroundColor: isLoading ? '#6B7280' : '#346ef2', 
                                color: 'white', 
                                borderColor: isLoading ? '#6B7280' : '#346ef2' 
                            }}
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center space-x-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Loading...</span>
                                </div>
                            ) : (
                                'Sign In'
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

// Wrap the LoginPage with the withGuest HOC
export default withGuest(LoginPage);
