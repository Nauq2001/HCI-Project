import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import OverviewPage from './pages/Overview/OverviewPage.jsx';
import LoginPage from './pages/Login/LoginPage';
import AppointmentPage from './pages/Appointment/AppointmentPage';
import MyPatientPage from './pages/MyPatient/MyPatientPage';
import MedicinePage from './pages/Medicine/MedicinePage';

export default function App() {
    const [activePage, setActivePage] = useState('Overview');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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
        <div className="flex overflow-hidden bg-[#F4F8FF] h-screen">
            {/* Sidebar */}
            <div className={`transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-60'}`}>
                <Sidebar
                    activePage={activePage}
                    setActivePage={setActivePage}
                    collapsed={sidebarCollapsed}
                />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col overflow-auto bg-[#F4F8FF]">
                {/* Header: truyền onLogout */}
                <Header
                    toggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
                    activePage={activePage}
                    onLogout={handleLogout}
                />
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );

    return (
        <BrowserRouter>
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
                                <OverviewPage />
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
