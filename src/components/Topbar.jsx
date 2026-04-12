import { Bell, Search, LogOut, Menu } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Topbar({ onMenuClick }) {
    const { userEmail, logout } = useAuth();

    return (
        <header className="topbar">
            {onMenuClick && (
                <button className="menu-btn" onClick={onMenuClick}>
                    <Menu size={24} />
                </button>
            )}
            <div className="topbar-left" style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-color-soft)', padding: '0.5rem 1rem', borderRadius: 'var(--border-radius-full)', width: '300px', border: '1px solid var(--border-color)' }}>
                <Search size={18} color="var(--text-muted)" style={{ marginRight: '0.5rem' }} />
                <input
                    type="text"
                    placeholder="Search projects or templates..."
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', width: '100%', fontSize: '0.875rem' }}
                />
            </div>

            <div className="topbar-right">
                <button className="btn-ghost" style={{ position: 'relative', padding: '0.5rem' }}>
                    <Bell size={20} />
                    <span style={{ position: 'absolute', top: '6px', right: '8px', width: '8px', height: '8px', background: 'var(--danger-color)', borderRadius: '50%' }}></span>
                </button>

                <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="avatar" style={{ background: 'var(--primary-color)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{userEmail || 'UMKM User'}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Makers Plan</span>
                    </div>
                    
                    <button 
                        onClick={logout}
                        title="Logout"
                        style={{ marginLeft: '1rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', padding: '0.5rem', borderRadius: '4px' }}
                        onMouseOver={(e) => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.color = '#ef4444'; }}
                        onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </header>
    )
}
