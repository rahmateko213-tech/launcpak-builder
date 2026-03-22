import { Plus, LayoutTemplate, Activity, Users, MousePointerClick, TrendingUp, Sparkles, Zap, Target } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// Mock Data
const stats = [
    { label: 'Total Visitors', value: '12,450', increase: '+14%', icon: <Users size={20} color="var(--info-color)" /> },
    { label: 'Conversion Rate', value: '4.2%', increase: '+1.2%', icon: <TrendingUp size={20} color="var(--secondary-color)" /> },
    { label: 'WA Leads', value: '284', increase: '+22%', icon: <Activity size={20} color="var(--warning-color)" /> },
    { label: 'Button Clicks', value: '1,203', increase: '+5%', icon: <MousePointerClick size={20} color="var(--accent-color)" /> }
]

const benefits = [
    { title: '1-Click Template', desc: 'Deploy desain landing page teruji hanya dengan satu klik.', icon: <LayoutTemplate size={24} color="var(--primary-color)" /> },
    { title: 'AI Copywriting', desc: 'Hasilkan teks jualan yang memikat tanpa pusing merangkai kata.', icon: <Sparkles size={24} color="var(--accent-color)" /> },
    { title: 'Bebas Hosting', desc: 'Website Anda otomatis online secepat kilat, siap jualan.', icon: <Zap size={24} color="var(--warning-color)" /> },
    { title: 'Optimasi Meta Ads', desc: 'Terintegrasi penuh dengan Meta Pixel untuk konversi terbaik.', icon: <Target size={24} color="var(--secondary-color)" /> }
]

const recentProjects = [
    { id: 1, name: 'SkinGlow Serum Landing Page', status: 'Published', views: '4,200', date: '2 days ago', thumbnail: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80' },
    { id: 2, name: 'Katalog Hijab Ramadhan', status: 'Draft', views: '0', date: '5 days ago', thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80' },
    { id: 3, name: 'Smartwatch Tech Promo', status: 'Published', views: '8,124', date: '1 week ago', thumbnail: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80' }
]

export default function Dashboard() {
    const navigate = useNavigate()

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Header Section */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Overview</h1>
                    <p className="text-secondary">Welcome back! Here's what's happening with your landing pages.</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn btn-secondary" onClick={() => navigate('/templates')}>
                        <LayoutTemplate size={18} /> Templates
                    </button>
                    <button className="btn btn-primary" onClick={() => navigate('/builder')}>
                        <Plus size={18} /> Buat Website Baru
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                {stats.map((stat, i) => (
                    <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="flex justify-between items-center">
                            <span className="text-muted" style={{ fontWeight: 500 }}>{stat.label}</span>
                            <div style={{ padding: '0.5rem', background: 'var(--bg-color-soft)', borderRadius: '8px' }}>
                                {stat.icon}
                            </div>
                        </div>
                        <div className="flex justify-between items-end">
                            <h2 style={{ fontSize: '2rem', margin: 0 }}>{stat.value}</h2>
                            <span style={{ color: 'var(--secondary-color)', fontSize: '0.875rem', fontWeight: 600, background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '12px' }}>
                                {stat.increase}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Benefits Section */}
            <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sparkles size={20} color="var(--primary-color)" /> Keuntungan LauncPak
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    {benefits.map((benefit, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', transition: 'transform 0.2s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                            <div style={{ padding: '0.75rem', background: 'var(--bg-color-soft)', borderRadius: '12px', width: 'fit-content' }}>
                                {benefit.icon}
                            </div>
                            <h4 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-primary)' }}>{benefit.title}</h4>
                            <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0, lineHeight: 1.5 }}>{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Projects */}
            <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Recent Websites</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>

                    {/* Create New Card */}
                    <div className="glass-panel flex-col items-center justify-center" style={{ minHeight: '260px', borderStyle: 'dashed', cursor: 'pointer' }} onClick={() => navigate('/builder')}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                            <Plus size={24} />
                        </div>
                        <h4 style={{ margin: 0 }}>Start from Scratch</h4>
                        <p className="text-muted" style={{ fontSize: '0.875rem', textAlign: 'center', padding: '0 2rem' }}>Build a new high-converting page instantly</p>
                    </div>

                    {/* Existing Projects */}
                    {recentProjects.map(project => (
                        <div key={project.id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ height: '140px', background: `url(${project.thumbnail}) center/cover` }}>
                                <div style={{ padding: '0.75rem', display: 'flex', justifyContent: 'flex-end' }}>
                                    <span style={{
                                        background: project.status === 'Published' ? 'var(--secondary-color)' : 'var(--warning-color)',
                                        color: project.status === 'Published' ? 'white' : '#000',
                                        fontSize: '0.75rem', fontWeight: 600, padding: '2px 10px', borderRadius: '12px',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}>
                                        {project.status}
                                    </span>
                                </div>
                            </div>
                            <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{project.name}</h4>
                                <div className="flex justify-between items-center text-muted" style={{ fontSize: '0.875rem' }}>
                                    <span className="flex items-center gap-1"><Users size={14} /> {project.views} views</span>
                                    <span>{project.date}</span>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

        </div>
    )
}
