import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LuCircleUserRound } from "react-icons/lu";
import { BiHelpCircle, BiLogOut, BiMessage, BiPhone } from "react-icons/bi";
import { HiChevronRight } from "react-icons/hi2";
import { FiUser } from "react-icons/fi";

export default function Header({ toggleSidebar, activePage, onLogout }) {
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showHelpCenter, setShowHelpCenter] = useState(false);
    const userMenuRef = useRef(null);
    const navigate = useNavigate();

    // Đóng menu khi click ngoài
    useEffect(() => {
        function handleClickOutside(event) {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setShowUserMenu(false);
                setShowHelpCenter(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleUserClick = () => {
        setShowUserMenu(!showUserMenu);
        setShowHelpCenter(false);
    };

    const handleHelpCenterClick = () => {
        setShowHelpCenter(!showHelpCenter);
    };

    const handleCallClick = () => {
        window.open("tel:123456789", "_self");
    };

    const handleMessageClick = () => {
        alert("Open the messaging interface here");
    };

    const handleLogoutClick = () => {
        if (window.confirm("Do you really want to logout?")) {
            onLogout();
            navigate("/login", { replace: true });
        }
    };

    return (
        <>
            <style jsx>{`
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

            <div className="w-full h-14 bg-white flex items-center justify-between shadow-md rounded-full px-4">
                {/* Toggle sidebar and breadcrumbs */}
                <div className="flex items-center space-x-2">
                    <button onClick={toggleSidebar} className="h-14 w-14 flex items-center justify-center">
                        <svg
                            className="h-6 w-6 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                    <div className="text-sm">
                        <span className="font-inter font-semibold text-gray-700">Dashboard</span>
                        <span className="mx-1 text-gray-500">/</span>
                        <span className="text-gray-700">{activePage}</span>
                    </div>
                </div>

                {/* Search and User Menu */}
                <div className="flex items-center space-x-3">
                    <input
                        type="text"
                        placeholder="🔍 Search"
                        className="px-3 py-1.5 text-sm rounded-full border border-gray-300 focus:outline-none focus:ring-1 focus:ring-sky-400"
                    />

                    <div className="relative" ref={userMenuRef}>
                        {/* Avatar button */}
                        <button
                            onClick={handleUserClick}
                            className="relative p-1 transition-all duration-200 rounded-full hover:bg-blue-50 hover:scale-110 hover:shadow-lg group"
                        >
                            <LuCircleUserRound
                                className={`h-6 w-6 transition-all duration-200 ${
                                    showUserMenu ? 'text-blue-600 scale-110' : 'text-gray-600 group-hover:text-blue-600'
                                }`}
                            />
                            {showUserMenu && (
                                <div className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 rounded-full animate-pulse" />
                            )}
                        </button>

                        {/* Dropdown chính */}
                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-fadeInScale">
                                {/* Thông tin user */}
                                <div className="px-4 py-3 border-b border-gray-100">
                                    <div className="flex items-center space-x-3">
                                        <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                            <FiUser className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-800">
                                                Rhymastic Vu Nguyen
                                            </div>
                                            <div className="text-xs text-gray-500">admin@example.com</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Help Center */}
                                <button
                                    onClick={handleHelpCenterClick}
                                    className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-blue-50 transition-all duration-150 flex items-center justify-between group"
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200">
                                            <BiHelpCircle className="h-4 w-4 text-blue-600" />
                                        </div>
                                        <span className="font-medium">Help Center</span>
                                    </div>
                                    <HiChevronRight
                                        className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                                            showHelpCenter ? 'rotate-90' : 'group-hover:translate-x-1'
                                        }`}
                                    />
                                </button>

                                <hr className="my-2 border-gray-100" />

                                {/* Logout */}
                                <button
                                    onClick={handleLogoutClick}
                                    className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition-all duration-150 flex items-center space-x-3"
                                >
                                    <div className="h-8 w-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200">
                                        <BiLogOut className="h-4 w-4 text-red-600" />
                                    </div>
                                    <span className="font-medium">Logout</span>
                                </button>
                            </div>
                        )}

                        {/* Help Center submenu */}
                        {showHelpCenter && (
                            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-60 animate-slideInRight">
                                <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50">
                                    <div className="flex items-center space-x-2">
                                        <BiHelpCircle className="h-5 w-5 text-blue-600" />
                                        <span className="text-sm font-semibold text-blue-900">
                      Help Center
                    </span>
                                    </div>
                                    <p className="text-xs text-blue-600 mt-1">
                                        How can we help you today?
                                    </p>
                                </div>

                                <div className="py-2">
                                    <button
                                        onClick={handleMessageClick}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-green-50 transition-all duration-150 flex items-center space-x-3 group"
                                    >
                                        <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-105 group-hover:bg-green-200">
                                            <BiMessage className="h-5 w-5 text-green-600" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-800">Messenger</div>
                                            <div className="text-xs text-gray-500">
                                                Chat with supporter.
                                            </div>
                                        </div>
                                    </button>

                                    <button
                                        onClick={handleCallClick}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-orange-50 transition-all duration-150 flex items-center space-x-3 group"
                                    >
                                        <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:scale-105 group-hover:bg-orange-200 transition-all duration-200">
                                            <BiPhone className="h-5 w-5 text-orange-600" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-800">Call</div>
                                            <div className="text-xs text-gray-500">
                                                123456789 - Free 24/7
                                            </div>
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