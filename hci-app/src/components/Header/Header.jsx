import { useState, useRef, useEffect } from "react";
import { LuCircleUserRound } from "react-icons/lu";
import { BiHelpCircle, BiLogOut, BiMessage, BiPhone } from "react-icons/bi";
import { HiChevronRight } from "react-icons/hi2";
import { FiUser } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";
import { BsSun, BsMoon } from "react-icons/bs";

export default function Header({ toggleSidebar, activePage, onLogout, isDarkMode, toggleDarkMode }) {
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showHelpCenter, setShowHelpCenter] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const userMenuRef = useRef(null);

    // Đóng menu khi click bên ngoài
    useEffect(() => {
        function handleClickOutside(event) {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setShowUserMenu(false);
                setShowHelpCenter(false);
                setShowSettings(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleUserClick = () => {
        setShowUserMenu(!showUserMenu);
        setShowHelpCenter(false);
    };

    const handleHelpCenterClick = () => {
        setShowHelpCenter(!showHelpCenter);
        setShowSettings(false);
    };

    const handleSettingsClick = () => {
        setShowSettings(!showSettings);
        setShowHelpCenter(false);
    };

    const handleCallClick = () => {
        window.open(`tel:123456789`, '_self');
    };

    const handleMessageClick = () => {
        alert("Open the messaging interface here");
    };

    const handleLogout = () => {
        if (confirm("Do you really want to logout?")) {
            onLogout();
        }
    };

    return (
        <>
            <style>{`
                @keyframes fadeInScale {
                    from {
                        opacity: 0;
                        transform: scale(0.95) translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                
                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                .animate-fadeInScale {
                    animation: fadeInScale 0.2s ease-out forwards;
                }
                
                .animate-slideInRight {
                    animation: slideInRight 0.2s ease-out forwards;
                }
            `}</style>

            <div className="w-full h-14 bg-white dark:bg-slate-800 flex items-center justify-between shadow-md dark:shadow-lg rounded-full px-4">
                <div className="flex items-center space-x-2">
                    <button onClick={toggleSidebar} className="h-14 w-14 flex items-center justify-center">
                        <svg className="h-6 w-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="text-sm">
                        <span className="font-inter font-semibold text-gray-700 dark:text-gray-200">Dashboard</span>
                        <span className="mx-1 text-gray-500 dark:text-gray-400">/</span>
                        <span className="text-gray-700 dark:text-gray-200">{activePage}</span>
                    </div>
                </div>

                <div className="flex items-center space-x-3">
                    <input
                        type="text"
                        placeholder="🔍 Search"
                        className="px-3 py-1.5 text-sm rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-sky-400 dark:focus:ring-sky-500"
                    />

                    {/* User Menu Container */}
                    <div className="relative" ref={userMenuRef}>
                        <button
                            onClick={handleUserClick}
                            className="relative p-1 transition-all duration-200 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:scale-110 hover:shadow-lg group"
                        >
                            <LuCircleUserRound className={`h-6 w-6 transition-all duration-200 ${
                                showUserMenu
                                    ? 'text-blue-600 dark:text-blue-400 scale-110'
                                    : 'text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                            }`} />
                            {/* Active indicator */}
                            {showUserMenu && (
                                <div className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse" />
                            )}
                        </button>

                        {/* User Menu Dropdown */}
                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl dark:shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-50 animate-fadeInScale">
                                {/* User Info Section */}
                                <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                            <FiUser className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">Rhymastic Vu Nguyen</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">admin@example.com</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Menu Items */}
                                <div className="py-1">
                                    <button
                                        onClick={handleHelpCenterClick}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-150 flex items-center justify-between group"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-800/40 transition-colors">
                                                <BiHelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <span className="font-medium">Help Center</span>
                                        </div>
                                        <HiChevronRight className={`h-4 w-4 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${
                                            showHelpCenter ? 'rotate-90' : 'group-hover:translate-x-1'
                                        }`} />
                                    </button>

                                    <button
                                        onClick={handleSettingsClick}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-150 flex items-center justify-between group"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <div className="h-8 w-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center group-hover:bg-purple-200 dark:group-hover:bg-purple-800/40 transition-colors">
                                                <IoSettingsOutline className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <span className="font-medium">Settings</span>
                                        </div>
                                        <HiChevronRight className={`h-4 w-4 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${
                                            showSettings ? 'rotate-90' : 'group-hover:translate-x-1'
                                        }`} />
                                    </button>
                                </div>

                                <hr className="my-2 border-gray-100 dark:border-gray-700" />

                                <button
                                    onClick={handleLogout}
                                    className="w-full px-4 py-3 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-150 flex items-center space-x-3 group"
                                >
                                    <div className="h-8 w-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center group-hover:bg-red-200 dark:group-hover:bg-red-800/40 transition-colors">
                                        <BiLogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
                                    </div>
                                    <span className="font-medium">Logout</span>
                                </button>
                            </div>
                        )}

                        {/* Help Center Submenu */}
                        {showHelpCenter && (
                            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl dark:shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-60 top-full animate-slideInRight">
                                <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                                    <div className="flex items-center space-x-2">
                                        <BiHelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                        <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">Help Center</span>
                                    </div>
                                    <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">How can we help you today?</p>
                                </div>

                                <div className="py-2">
                                    <button
                                        onClick={handleMessageClick}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-150 flex items-center space-x-3 group"
                                    >
                                        <div className="h-10 w-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center group-hover:bg-green-200 dark:group-hover:bg-green-800/40 transition-all duration-200 group-hover:scale-105">
                                            <BiMessage className="h-5 w-5 text-green-600 dark:text-green-400" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-800 dark:text-gray-200">Messenger</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Chat with supporter.</div>
                                        </div>
                                    </button>

                                    <button
                                        onClick={handleCallClick}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all duration-150 flex items-center space-x-3 group"
                                    >
                                        <div className="h-10 w-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center group-hover:bg-orange-200 dark:group-hover:bg-orange-800/40 transition-all duration-200 group-hover:scale-105">
                                            <BiPhone className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-800 dark:text-gray-200">Call</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">123456789 - Free 24/7 if you pay before</div>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Settings Submenu */}
                        {showSettings && (
                            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl dark:shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-60 top-full animate-slideInRight">
                                <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                                    <div className="flex items-center space-x-2">
                                        <IoSettingsOutline className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                        <span className="text-sm font-semibold text-purple-900 dark:text-purple-100">Settings</span>
                                    </div>
                                    <p className="text-xs text-purple-600 dark:text-purple-300 mt-1">Customize your experience</p>
                                </div>

                                <div className="py-2">
                                    <button
                                        onClick={() => {
                                            console.log('Dark mode toggle clicked!');
                                            console.log('Current isDarkMode:', isDarkMode);
                                            toggleDarkMode();
                                        }}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-150 flex items-center space-x-3 group"
                                    >
                                        <div className="h-10 w-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-600 transition-all duration-200 group-hover:scale-105">
                                            {isDarkMode ? (
                                                <BsSun className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                                            ) : (
                                                <BsMoon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-800 dark:text-gray-200">
                                                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                                            </div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                {isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                                            </div>
                                        </div>
                                        <div className={`w-12 h-6 rounded-full transition-all duration-300 ${
                                            isDarkMode 
                                                ? 'bg-blue-600 dark:bg-blue-500' 
                                                : 'bg-gray-300 dark:bg-gray-600'
                                        } relative`}>
                                            <div className={`w-4 h-4 bg-white rounded-full transition-all duration-300 absolute top-1 ${
                                                isDarkMode ? 'right-1' : 'left-1'
                                            }`} />
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}