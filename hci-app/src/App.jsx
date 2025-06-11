import { useState } from 'react';
import Header from './components/Header/Header.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import Overview from './pages/Overview/OverviewPage.jsx'

export default function App() {
    const [activePage, setActivePage] = useState('Overview');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="flex overflow-hidden bg-[#F4F8FF] h-screen">
            {/* Sidebar */}
            <div className={`transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-60'}`}>
                <Sidebar
                    activePage={activePage}
                    setActivePage={setActivePage}
                    collapsed={sidebarCollapsed}
                />
            </div>
            <div className="flex-1 flex flex-col overflow-auto bg-[F4F8FF]">
                <Header toggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} activePage={activePage} />

                <div className="p-6">
                    <h1 className="text-2xl font-bold">{activePage}</h1>
                    <p className="text-gray-600 mt-2">
                        <Overview />
                    </p>
                </div>
            </div>
        </div>
    );
}
