import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import './DashboardLayout.css' // We'll create specific layout CSS

export default function DashboardLayout() {
    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content flex-col">
                <Topbar />
                <main className="page-wrapper">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
