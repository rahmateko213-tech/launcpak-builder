import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import './DashboardLayout.css'

export default function DashboardLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const location = useLocation()

    // Detect if we're on the builder page for full-screen mode
    const isBuilderPage = location.pathname === '/builder'

    return (
        <div className="app-container">
            <div
                className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`}
                onClick={() => setIsSidebarOpen(false)}
            ></div>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <div className="main-content flex-col">
                <Topbar onMenuClick={() => setIsSidebarOpen(true)} />
                <main className={isBuilderPage ? 'page-wrapper page-wrapper-fullscreen' : 'page-wrapper'}>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
