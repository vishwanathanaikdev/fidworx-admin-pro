// src/components/dashboard/Navbar.js
"use client";
import React, { useState, useEffect, useRef } from 'react';
import Cookies from 'js-cookie';
import { Bell, LogOut, AlertTriangle, X } from 'lucide-react';
import { getNotifications, markNotificationsAsRead } from '@/lib/api';
import { formatDistanceToNow } from 'date-fns';

const Navbar = () => {
    const [user, setUser] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const [isModalAnimating, setIsModalAnimating] = useState(false);
    const dropdownRef = useRef(null);
    const [notificationsPage, setNotificationsPage] = useState(1);
    const [hasMoreNotifications, setHasMoreNotifications] = useState(true);
    const [notificationsLoading, setNotificationsLoading] = useState(false);


    useEffect(() => {
        const userId = Cookies.get('userId');
        const userEmail = Cookies.get('userEmail');

        if (userId && userEmail) {
            const currentUser = { userId, email: userEmail };
            setUser(currentUser);
            fetchNotifications(currentUser.userId, 1, true);
            
            // const intervalId = setInterval(() => fetchNotifications(currentUser.userId, 1, true), 30000);
            // return () => clearInterval(intervalId);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchNotifications = async (userId, page, initial = false) => {
        if (notificationsLoading) return;
        setNotificationsLoading(true);
        try {
            const response = await getNotifications(userId, page);
            if (response.success) {
                if (initial) {
                    setNotifications(response.data || []);
                } else {
                    setNotifications(prev => [...prev, ...(response.data || [])]);
                }
                if ((response.data || []).length < 10) {
                    setHasMoreNotifications(false);
                }
                setNotificationsPage(page);
            }
        } catch (error) {
            console.error("Failed to fetch notifications:", error);
        } finally {
            setNotificationsLoading(false);
        }
    };


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleBellClick = async () => {
        setIsDropdownOpen(!isDropdownOpen);
        if (!isDropdownOpen && user) {
            const unreadIds = notifications.filter(n => !n.isRead).map(n => n._id);
            if (unreadIds.length > 0) {
                await markNotificationsAsRead(unreadIds);
                fetchNotifications(user.userId, 1, true);
            }
        }
    };

    const handleLogoutClick = () => {
        setShowLogoutConfirm(true);
        setIsModalAnimating(true);
    };

    const handleCloseModal = () => {
        setIsModalAnimating(false);
        setTimeout(() => setShowLogoutConfirm(false), 300);
    };

    const confirmLogout = () => {
        Cookies.remove('userId');
        Cookies.remove('userEmail');
        Cookies.remove('menuData');
        Cookies.remove('role');
        localStorage.removeItem('user');
        window.location.href = '/login';
    };

    const handleLoadMoreNotifications = () => {
        if (user) {
            fetchNotifications(user.userId, notificationsPage + 1);
        }
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <>
            <header className="bg-white shadow-sm p-4 flex justify-between items-center">
                <div>
                    {/* You can add a search bar or other elements here if needed */}
                </div>
                <div className="flex items-center space-x-6">
                    {/* Notification Bell */}
                    <div className="relative" ref={dropdownRef}>
                        <button onClick={handleBellClick} className="relative text-gray-600 hover:text-gray-800 focus:outline-none transition-colors duration-200">
                            <Bell size={24} />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white animate-pulse">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-50 animate-fadeIn">
                                <div className="py-2 px-4 font-bold text-gray-800 border-b">Notifications</div>
                                <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                                    {notifications.length > 0 ? (
                                        notifications.map(notification => (
                                            <div key={notification._id} className={`p-4 transition-colors duration-200 hover:bg-gray-50 ${!notification.isRead ? 'bg-blue-50' : ''}`}>
                                                <p className="text-sm text-gray-800">{notification.message}</p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-4 text-center text-sm text-gray-500">
                                            You have no new notifications.
                                        </div>
                                    )}
                                    {hasMoreNotifications && (
                                        <div className="p-2 text-center">
                                            <button
                                                onClick={handleLoadMoreNotifications}
                                                disabled={notificationsLoading}
                                                className="text-sm text-blue-600 hover:underline"
                                            >
                                                {notificationsLoading ? 'Loading...' : 'Load More'}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Logout Button */}
                    <button 
                        onClick={handleLogoutClick} 
                        title="Logout" 
                        className="text-gray-500 hover:text-blue-600 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-50"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            {/* Enhanced Blue-themed Logout Confirmation Modal */}
            {showLogoutConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Animated Background Blur with Blue Theme */}
                    <div 
                        className={`fixed inset-0 transition-all duration-500 ${
                            isModalAnimating 
                                ? 'backdrop-blur-md bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-cyan-500/15' 
                                : 'backdrop-blur-none bg-transparent'
                        }`}
                        onClick={handleCloseModal}
                    >
                        {/* Floating Particles Effect - Blue Theme */}
                        <div className="absolute inset-0 overflow-hidden">
                            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/40 rounded-full animate-float-slow"></div>
                            <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-indigo-400/35 rounded-full animate-float-medium"></div>
                            <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-cyan-400/40 rounded-full animate-float-fast"></div>
                            <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-sky-400/35 rounded-full animate-float-slow"></div>
                            <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-blue-300/30 rounded-full animate-float-medium"></div>
                            <div className="absolute bottom-1/3 right-2/3 w-2.5 h-2.5 bg-indigo-300/25 rounded-full animate-float-fast"></div>
                        </div>
                    </div>

                    {/* Modal Content */}
                    <div 
                        className={`relative bg-white/85 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md mx-auto border border-blue-200/30 transition-all duration-500 ${
                            isModalAnimating 
                                ? 'scale-100 opacity-100 translate-y-0' 
                                : 'scale-95 opacity-0 translate-y-4'
                        }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Blue Gradient Border Effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-indigo-500/25 to-cyan-500/20 blur-xl -z-10"></div>
                        
                        {/* Close Button */}
                        <button 
                            onClick={handleCloseModal}
                            className="absolute top-4 right-4 text-gray-400 hover:text-blue-600 transition-colors duration-200 p-1 rounded-full hover:bg-blue-100/50"
                        >
                            <X size={20} />
                        </button>

                        {/* Modal Header */}
                        <div className="flex items-center mb-6">
                            <div className="relative">
                                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-3 rounded-full shadow-lg">
                                    <AlertTriangle className="text-white" size={24} />
                                </div>
                                {/* Blue Pulsing Ring Effect */}
                                <div className="absolute inset-0 bg-blue-500/40 rounded-full animate-ping"></div>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">Confirm Logout</h3>
                                <p className="text-sm text-gray-600">Are you sure you want to sign out of your account?</p>
                            </div>
                        </div>

                        {/* Modal Actions */}
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={handleCloseModal}
                                className="px-6 py-2.5 bg-gray-100/70 backdrop-blur-sm text-gray-700 rounded-xl hover:bg-gray-200/70 transition-all duration-200 font-medium border border-gray-200/50 hover:shadow-md"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmLogout}
                                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                            >
                                Yes, Logout
                            </button>
                        </div>

                        {/* Bottom Blue Accent Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 rounded-b-2xl"></div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes float-slow {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    50% {
                        transform: translateY(-20px) rotate(180deg);
                    }
                }

                @keyframes float-medium {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    50% {
                        transform: translateY(-15px) rotate(90deg);
                    }
                }

                @keyframes float-fast {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    50% {
                        transform: translateY(-10px) rotate(270deg);
                    }
                }

                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }

                .animate-float-slow {
                    animation: float-slow 6s ease-in-out infinite;
                }

                .animate-float-medium {
                    animation: float-medium 4s ease-in-out infinite;
                }

                .animate-float-fast {
                    animation: float-fast 3s ease-in-out infinite;
                }
            `}</style>
        </>
    );
};

export default Navbar;