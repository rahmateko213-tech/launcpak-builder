import { NavLink } from 'react-router-dom'
import { LayoutDashboard, LayoutTemplate, PenTool, Focus, Paintbrush, X } from 'lucide-react'

export default function Sidebar({ isOpen, onClose }) {
    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="logo-container" style={{ justifyContent: 'space-between', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="logo-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
                    </div>
                    <div className="logo-text">LaunnchPad</div>
                </div>
                <button className="close-sidebar-btn" onClick={onClose}>
                    <X size={24} />
                </button>
            </div>

            <nav className="nav-links">
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/builder" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <Paintbrush size={20} />
                    <span>Site Builder</span>
                </NavLink>

                <NavLink to="/templates" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <LayoutTemplate size={20} />
                    <span>Templates</span>
                </NavLink>

                <NavLink to="/ai-tools" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <PenTool size={20} />
                    <span>AI Generators</span>
                </NavLink>

                <NavLink to="/pixel-manager" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <Focus size={20} />
                    <span>Pixel Manager</span>
                </NavLink>
            </nav>
        </aside>
    )
}
