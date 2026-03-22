import { Bell, Search } from 'lucide-react'

export default function Topbar() {
    return (
        <header className="topbar">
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

                <div className="user-profile">
                    <div className="avatar">U</div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>UMKM User</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pro Plan</span>
                    </div>
                </div>
            </div>
        </header>
    )
}
