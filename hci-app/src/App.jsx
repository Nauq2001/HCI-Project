import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import OverviewPage from './pages/Overview/OverviewPage.jsx';
import LoginPage from './pages/Login/LoginPage';
import AppointmentPage from './pages/Appointment/AppointmentPage';
import MyPatientPage from './pages/MyPatient/MyPatientPage';
import MedicinePage from './pages/Medicine/MedicinePage';

// Function to get initial active page based on current URL
function getInitialActivePage() {
    const pathToPage = {
        '/overview': 'Overview',
        '/appointment': 'Appointment',
        '/my-patient': 'Patients',
        '/medicine': 'Medicine'
    };
    
    const currentPath = window.location.pathname;
    return pathToPage[currentPath] || 'Overview';
}

// Component to sync activePage with current URL
function ActivePageSync({ setActivePage }) {
    const location = useLocation();
    
    useEffect(() => {
        // Map URL paths to page labels
        const pathToPage = {
            '/overview': 'Overview',
            '/appointment': 'Appointment',
            '/my-patient': 'Patients',
            '/medicine': 'Medicine'
        };
        
        const currentPage = pathToPage[location.pathname];
        if (currentPage) {
            setActivePage(currentPage);
        }
    }, [location.pathname, setActivePage]);
    
    return null;
}

export default function App() {
    const [activePage, setActivePage] = useState(getInitialActivePage);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('darkMode');
        const darkMode = saved ? JSON.parse(saved) : false;
        
        // Apply dark mode immediately during initialization
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        
        return darkMode;
    });

    // Save dark mode preference to localStorage
    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
        console.log('App.jsx: Dark mode state changed to:', isDarkMode);
        console.log('App.jsx: Current HTML classes:', document.documentElement.className);
        
        // Force a re-render by removing and re-adding the class
        document.documentElement.classList.remove('dark');
        
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            console.log('App.jsx: Added dark class to HTML element');
            console.log('App.jsx: HTML classes after adding dark:', document.documentElement.className);
        } else {
            console.log('App.jsx: Removed dark class from HTML element');
            console.log('App.jsx: HTML classes after removing dark:', document.documentElement.className);
        }
        
        // Force a repaint
        document.body.style.display = 'none';
        document.body.offsetHeight; // Trigger reflow
        document.body.style.display = '';
    }, [isDarkMode]);

    const toggleDarkMode = () => {
        console.log('App.jsx: toggleDarkMode called, current state:', isDarkMode);
        setIsDarkMode(!isDarkMode);
        console.log('App.jsx: Setting new state to:', !isDarkMode);
    };

    // IsLoggedIn state: check flag in localStorage
    const [isLoggedIn, setIsLoggedIn] = useState(
        () => localStorage.getItem('isLoggedIn') === 'true'
    );

    // Update isLoggedIn state when user logs out
    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        setIsLoggedIn(false);
    };

    const MainLayout = ({ children }) => (
        <div className="flex overflow-hidden bg-[#F4F8FF] dark:bg-slate-900 h-screen">
            {/* Dark mode test indicator */}
            <div className="fixed top-0 left-0 z-50 p-2 bg-red-500 text-white text-xs">
                Dark Mode: {isDarkMode ? 'ON' : 'OFF'}
            </div>
            
            {/* Sidebar */}
            <div className={`transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-60'}`}>
                <Sidebar
                    activePage={activePage}
                    setActivePage={setActivePage}
                    collapsed={sidebarCollapsed}
                />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col overflow-auto bg-[#F4F8FF] dark:bg-slate-900">
                {/* Header: truyền onLogout */}
                <Header
                    toggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
                    activePage={activePage}
                    onLogout={handleLogout}
                    isDarkMode={isDarkMode}
                    toggleDarkMode={toggleDarkMode}
                />
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );

    return (
        <BrowserRouter>
            <ActivePageSync setActivePage={setActivePage} />
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route
                    path="/login"
                    element={
                        <LoginPage onLoginSuccess={() => {
                            localStorage.setItem('isLoggedIn', 'true');
                            setIsLoggedIn(true);
                        }} />
                    }
                />

                <Route
                    path="/overview"
                    element={
                        isLoggedIn ? (
                            <MainLayout>
                                <OverviewPage setActivePage={setActivePage} />
                            </MainLayout>
                        ) : (
                            <Navigate to="/login" replace />
                        )
                    }
                />

                <Route
                    path="/appointment"
                    element={
                        isLoggedIn ? (
                            <MainLayout>
                                <AppointmentPage setActivePage={setActivePage} />
                            </MainLayout>
                        ) : (
                            <Navigate to="/login" replace />
                        )
                    }
                />

                <Route
                    path="/my-patient"
                    element={
                        isLoggedIn ? (
                            <MainLayout>
                                <MyPatientPage />
                            </MainLayout>
                        ) : (
                            <Navigate to="/login" replace />
                        )
                    }
                />

                <Route
                    path="/medicine"
                    element={
                        isLoggedIn ? (
                            <MainLayout>
                                <MedicinePage />
                            </MainLayout>
                        ) : (
                            <Navigate to="/login" replace />
                        )
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}
