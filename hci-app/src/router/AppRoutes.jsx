import { Routes, Route } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import OverviewPage from '../pages/OverviewPage';
import AppointmentPage from '../pages/AppointmentPage';
import MyPatientsPage from '../pages/MyPatientsPage';
import MedicinePage from '../pages/MedicinePage';
import MessengerPage from '../pages/MessengerPage';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/appointment" element={<AppointmentPage />} />
            <Route path="/mypatients" element={<MyPatientsPage />} />
            <Route path="/medicine" element={<MedicinePage />} />
            <Route path="/messenger" element={<MessengerPage />} />
        </Routes>
    );
}
