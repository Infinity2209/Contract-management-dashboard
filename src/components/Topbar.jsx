import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Upload, Bell, User, LogOut, Settings, ChevronDown } from 'lucide-react';

const Topbar = () => {
    const { user, logout } = useContext(AuthContext);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    // const [notifications] = useState(3); // Mock notification count

    const toggleProfileDropdown = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    const getInitials = (name) => {
        if (!name) return 'UN';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <div className="bg-white shadow-sm border-b border-gray-100 px-6 py-4">
            <div className="flex justify-between items-center">
                {/* Left section - Title and breadcrumb */}
                <div className="flex items-center space-x-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Contracts Dashboard</h1>
                        <p className="text-sm text-gray-500 mt-1">Manage and monitor your contract portfolio</p>
                    </div>
                </div>

                {/* Right section - Actions and user menu */}
                <div className="flex items-center space-x-4">
                    {/* User Profile Dropdown */}
                    <div className="relative">
                        <button
                            onClick={toggleProfileDropdown}
                            className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-all duration-200"
                        >
                            {/* Avatar */}
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
                                {getInitials(user?.fullName || user?.username)}
                            </div>
                            
                            {/* User Info */}
                            <div className="hidden md:block text-left">
                                <div className="text-sm font-semibold text-gray-900">
                                    {user?.fullName || user?.username || 'User'}
                                </div>
                                <div className="text-xs text-gray-500">
                                    {user?.role || 'Administrator'}
                                </div>
                            </div>
                            
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {/* Dropdown Menu */}
                        {isProfileDropdownOpen && (
                            <>
                                {/* Backdrop */}
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setIsProfileDropdownOpen(false)}
                                ></div>
                                
                                {/* Dropdown Content */}
                                <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-2">
                                    {/* User Info Header */}
                                    <div className="px-4 py-3 border-b border-gray-100">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                                                {getInitials(user?.fullName || user?.username)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-semibold text-gray-900">
                                                    {user?.fullName || user?.username || 'User'}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {user?.email || 'user@example.com'}
                                                </div>
                                                <div className="text-xs text-blue-600 font-medium">
                                                    {user?.role || 'Administrator'}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Menu Items */}
                                    <div className="py-2">
                                        <button className="w-full flex items-center space-x-3 px-4 py-2.5 text-left hover:bg-gray-50 transition-colors duration-150">
                                            <User className="w-4 h-4 text-gray-500" />
                                            <span className="text-sm text-gray-700">View Profile</span>
                                        </button>
                                        
                                        <button className="w-full flex items-center space-x-3 px-4 py-2.5 text-left hover:bg-gray-50 transition-colors duration-150">
                                            <Settings className="w-4 h-4 text-gray-500" />
                                            <span className="text-sm text-gray-700">Account Settings</span>
                                        </button>
                                    </div>

                                    {/* Logout */}
                                    <div className="border-t border-gray-100 py-2">
                                        <button
                                            onClick={() => {
                                                setIsProfileDropdownOpen(false);
                                                logout();
                                            }}
                                            className="w-full flex items-center space-x-3 px-4 py-2.5 text-left hover:bg-red-50 transition-colors duration-150 text-red-600"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            <span className="text-sm font-medium">Sign out</span>
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topbar;