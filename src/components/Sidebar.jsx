import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, BarChart3, FileBarChart, Settings, ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
    const location = useLocation();

    const menuItems = [
        { name: 'Contracts', path: '/', icon: FileText, badge: null },
        { name: 'Insights', path: '/insights', icon: BarChart3, badge: 'New' },
        { name: 'Reports', path: '/reports', icon: FileBarChart, badge: null },
        { name: 'Settings', path: '/settings', icon: Settings, badge: null },
    ];

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    return (
        <div className={`${isCollapsed ? 'w-14 md:w-20' : 'w-60 md:w-60'} bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen transition-all duration-300 ease-in-out shadow-2xl fixed top-0 left-0 z-50`}>
            {/* Header */}
            <div className="p-4 border-b border-gray-700">
                <div className="flex items-center justify-between">
                    {!isCollapsed && (
                        <div>
                            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                ContractHub
                            </h2>
                            <p className="text-xs text-gray-400 mt-1">Enterprise Dashboard</p>
                        </div>
                    )}
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200 ml-auto"
                    >
                        {isCollapsed ? (
                            <ChevronRight className="w-5 h-5" />
                        ) : (
                            <ChevronLeft className="w-5 h-5" />
                        )}
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <nav className="mt-6 px-3">
                <ul className="space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    className={`group relative flex items-center px-3 py-3 rounded-xl transition-all duration-200 ${isActive
                                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/25 text-white'
                                            : 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                                        }`}
                                    title={isCollapsed ? item.name : ''}
                                >
                                    <Icon className={`${isCollapsed ? 'w-6 h-6' : 'w-5 h-5'} ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'} transition-colors duration-200`} />

                                    {!isCollapsed && (
                                        <div className="flex items-center justify-between w-full ml-3">
                                            <span className="font-medium">{item.name}</span>
                                            {item.badge && (
                                                <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    {/* Active indicator */}
                                    {isActive && (
                                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white rounded-l-full"></div>
                                    )}

                                    {/* Tooltip for collapsed state */}
                                    {isCollapsed && (
                                        <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                                            {item.name}
                                            {item.badge && (
                                                <span className="ml-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;