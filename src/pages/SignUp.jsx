import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Eye, EyeOff, User, Lock, UserPlus, Mail, Shield, CheckCircle2, AlertCircle } from 'lucide-react';

const SignUp = () => {
    const { signup } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        fullName: '',
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);
    const navigate = useNavigate();

    // Password strength checker
    const checkPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        if (name === 'password') {
            setPasswordStrength(checkPasswordStrength(value));
        }
    };

    const getPasswordStrengthColor = () => {
        if (passwordStrength <= 1) return 'bg-red-500';
        if (passwordStrength <= 3) return 'bg-yellow-500';
        return 'bg-green-500';
    };

    const getPasswordStrengthText = () => {
        if (passwordStrength <= 1) return 'Weak';
        if (passwordStrength <= 3) return 'Medium';
        return 'Strong';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (!acceptTerms) {
            setError('Please accept the terms and conditions');
            return;
        }

        if (passwordStrength < 2) {
            setError('Please choose a stronger password');
            return;
        }

        setIsLoading(true);
        
        // Simulate API call delay
        setTimeout(() => {
            if (signup(formData.username, formData.password, formData.fullName)) {
                navigate('/');
            } else {
                setError('Username already exists. Please choose a different one.');
            }
            setIsLoading(false);
        }, 1200);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 p-4 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -inset-10 opacity-40">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                    <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
                    <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
                </div>
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${2 + Math.random() * 3}s`
                        }}
                    ></div>
                ))}
            </div>

            {/* Main container */}
            <div className="relative w-full max-w-lg">
                <div className="bg-white/10 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-white/20 relative">
                    {/* Decorative elements */}
                    <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-full opacity-80 animate-bounce"></div>
                    <div className="absolute -bottom-6 -left-6 w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-60"></div>
                    <div className="absolute top-1/4 -right-4 w-6 h-6 bg-gradient-to-r from-teal-300 to-emerald-300 rounded-full opacity-70"></div>
                    
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl mb-6 shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                            <UserPlus className="w-12 h-12 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-emerald-200 to-teal-200 bg-clip-text text-transparent mb-2">
                            Join Our Community
                        </h1>
                        <p className="text-white/70 text-lg">Create your account and start your journey with us</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl backdrop-blur-sm">
                            <div className="flex items-center">
                                <AlertCircle className="w-5 h-5 text-red-300 mr-3" />
                                <span className="text-red-200 font-medium">{error}</span>
                            </div>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Full Name Field */}
                        <div className="group">
                            <label htmlFor="fullName" className="block text-sm font-semibold text-white/90 mb-2 flex items-center">
                                <User className="w-4 h-4 mr-2" />
                                Full Name
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-white/50 group-focus-within:text-emerald-400 transition-colors duration-200" />
                                </div>
                                <input
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-400 transition-all duration-300 text-white placeholder-white/50"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>
                        </div>

                        {/* Username Field */}
                        <div className="group">
                            <label htmlFor="username" className="block text-sm font-semibold text-white/90 mb-2 flex items-center">
                                <Mail className="w-4 h-4 mr-2" />
                                Username
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-white/50 group-focus-within:text-emerald-400 transition-colors duration-200" />
                                </div>
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-400 transition-all duration-300 text-white placeholder-white/50"
                                    placeholder="Choose a unique username"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="group">
                            <label htmlFor="password" className="block text-sm font-semibold text-white/90 mb-2 flex items-center">
                                <Lock className="w-4 h-4 mr-2" />
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Shield className="h-5 w-5 text-white/50 group-focus-within:text-emerald-400 transition-colors duration-200" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-12 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-400 transition-all duration-300 text-white placeholder-white/50"
                                    placeholder="Create a strong password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center hover:bg-white/10 rounded-r-xl transition-colors duration-200"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-5 w-5 text-white/70 hover:text-white transition-colors" />
                                    ) : (
                                        <Eye className="h-5 w-5 text-white/70 hover:text-white transition-colors" />
                                    )}
                                </button>
                            </div>
                            
                            {/* Password Strength Indicator */}
                            {formData.password && (
                                <div className="mt-2">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs text-white/70">Password Strength:</span>
                                        <span className={`text-xs font-semibold ${
                                            passwordStrength <= 1 ? 'text-red-300' : 
                                            passwordStrength <= 3 ? 'text-yellow-300' : 'text-green-300'
                                        }`}>
                                            {getPasswordStrengthText()}
                                        </span>
                                    </div>
                                    <div className="w-full bg-white/20 rounded-full h-2">
                                        <div 
                                            className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                                            style={{ width: `${(passwordStrength / 5) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Confirm Password Field */}
                        <div className="group">
                            <label htmlFor="confirmPassword" className="block text-sm font-semibold text-white/90 mb-2 flex items-center">
                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                Confirm Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Shield className="h-5 w-5 text-white/50 group-focus-within:text-emerald-400 transition-colors duration-200" />
                                </div>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    className={`w-full pl-12 pr-12 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-400 transition-all duration-300 text-white placeholder-white/50 ${
                                        formData.confirmPassword && formData.password !== formData.confirmPassword 
                                            ? 'border-red-400 focus:border-red-400 focus:ring-red-500/50' 
                                            : ''
                                    }`}
                                    placeholder="Confirm your password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center hover:bg-white/10 rounded-r-xl transition-colors duration-200"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="h-5 w-5 text-white/70 hover:text-white transition-colors" />
                                    ) : (
                                        <Eye className="h-5 w-5 text-white/70 hover:text-white transition-colors" />
                                    )}
                                </button>
                            </div>
                            
                            {/* Password Match Indicator */}
                            {formData.confirmPassword && (
                                <div className="mt-2 flex items-center">
                                    {formData.password === formData.confirmPassword ? (
                                        <>
                                            <CheckCircle2 className="w-4 h-4 text-green-400 mr-2" />
                                            <span className="text-xs text-green-300">Passwords match</span>
                                        </>
                                    ) : (
                                        <>
                                            <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                                            <span className="text-xs text-red-300">Passwords do not match</span>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Terms and Conditions */}
                        <div className="flex items-start space-x-3">
                            <input
                                id="terms"
                                type="checkbox"
                                checked={acceptTerms}
                                onChange={(e) => setAcceptTerms(e.target.checked)}
                                className="w-5 h-5 mt-0.5 text-emerald-500 bg-white/10 border-white/30 rounded focus:ring-emerald-500 focus:ring-2"
                            />
                            <label htmlFor="terms" className="text-sm text-white/80 leading-relaxed">
                                I agree to the{' '}
                                <button type="button" className="text-emerald-300 hover:text-emerald-200 underline-offset-2 hover:underline transition-colors">
                                    Terms of Service
                                </button>
                                {' '}and{' '}
                                <button type="button" className="text-emerald-300 hover:text-emerald-200 underline-offset-2 hover:underline transition-colors">
                                    Privacy Policy
                                </button>
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading || !acceptTerms}
                            className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-2xl hover:shadow-emerald-500/25 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden"
                        >
                            {/* Button glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                            
                            {isLoading ? (
                                <div className="flex items-center justify-center relative z-10">
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                                    Creating Account...
                                </div>
                            ) : (
                                <span className="relative z-10 flex items-center justify-center">
                                    <UserPlus className="w-5 h-5 mr-2" />
                                    Create My Account
                                </span>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-8 flex items-center">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                        <span className="px-6 text-white/60 text-sm font-medium">OR</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                    </div>

                    {/* Social Signup Buttons */}
                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-center py-3 px-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white/90 font-medium hover:bg-white/20 transition-all duration-200">
                            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Sign up with Google
                        </button>
                        <button className="w-full flex items-center justify-center py-3 px-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white/90 font-medium hover:bg-white/20 transition-all duration-200">
                            <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                            </svg>
                            Sign up with Twitter
                        </button>
                        <button className="w-full flex items-center justify-center py-3 px-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white/90 font-medium hover:bg-white/20 transition-all duration-200">
                            <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.083.343-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                            </svg>
                            Sign up with Pinterest
                        </button>
                    </div>

                    {/* Login Link */}
                    <div className="mt-8 text-center">
                        <p className="text-white/70">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-emerald-300 hover:text-emerald-200 font-bold underline-offset-4 hover:underline transition-all duration-200"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>

                    {/* Additional Info */}
                    <div className="mt-6 text-center">
                        <p className="text-white/50 text-xs">
                            By creating an account, you agree to receive marketing emails. 
                            You can unsubscribe at any time.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;