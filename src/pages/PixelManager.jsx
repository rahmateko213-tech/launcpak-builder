import { useState, useEffect } from 'react'
import { Activity, Plus, Save, SwitchCamera, ToggleLeft, ToggleRight, X } from 'lucide-react'

export default function PixelManager() {
    const [pixels, setPixels] = useState(() => {
        const saved = localStorage.getItem('saved_pixels')
        if (saved) {
            try {
                return JSON.parse(saved)
            } catch (e) {
                console.error("Error parsing saved pixels", e)
            }
        }
        return [
            { id: 1, platform: 'Meta', pixelId: '1029384756', active: true, events: ['ViewContent', 'AddToCart'] },
            { id: 2, platform: 'TikTok', pixelId: 'Tiktok-987654321', active: true, events: ['ViewContent', 'Purchase'] }
        ]
    })

    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [newPlatform, setNewPlatform] = useState('Google')
    const [newPixelId, setNewPixelId] = useState('')

    const togglePixel = (id) => {
        setPixels(pixels.map(p => p.id === id ? { ...p, active: !p.active } : p))
    }

    const toggleEvent = (id, event) => {
        setPixels(pixels.map(p => {
            if (p.id === id) {
                const newEvents = p.events.includes(event) 
                    ? p.events.filter(e => e !== event)
                    : [...p.events, event]
                return { ...p, events: newEvents }
            }
            return p
        }))
    }

    const handleConfirmAdd = () => {
        if (!newPlatform.trim() || !newPixelId.trim()) {
            alert('Silakan lengkapi Platform dan ID Pixel.')
            return
        }
        
        setPixels([...pixels, {
            id: Date.now(),
            platform: newPlatform.trim(),
            pixelId: newPixelId.trim(),
            active: true,
            events: ['ViewContent']
        }])
        
        setIsAddModalOpen(false)
        setNewPlatform('Google')
        setNewPixelId('')
    }

    const handleSave = () => {
        localStorage.setItem('saved_pixels', JSON.stringify(pixels))
        alert('Konfigurasi Pixel Berhasil Disimpan!')
    }

    return (
        <div className="animate-fade-in flex-col gap-4" style={{ maxWidth: '900px' }}>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-gradient">Pixel Manager</h1>
                    <p className="text-secondary">Track conversions and optimize your ads precisely across platforms.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
                    <Plus size={18} /> Add New Pixel
                </button>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Activity size={20} color="var(--primary-color)" /> Global Active Pixels
                </h3>

                <div className="flex-col gap-4">
                    {pixels.map((pixel, idx) => (
                        <div key={pixel.id} style={{
                            background: 'var(--bg-color-soft)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--border-radius)',
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div style={{ width: '40px', height: '40px', background: 'var(--bg-card)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                        {pixel.platform.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{pixel.platform} Pixel</h4>
                                        <span className="text-muted" style={{ fontSize: '0.85rem' }}>ID: {pixel.pixelId}</span>
                                    </div>
                                </div>
                                <div onClick={() => togglePixel(pixel.id)} style={{ cursor: 'pointer' }}>
                                    {pixel.active ? <ToggleRight size={32} color="var(--secondary-color)" /> : <ToggleLeft size={32} color="var(--text-muted)" />}
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                                <p className="text-secondary" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Tracking Events:</p>
                                <div className="flex gap-2">
                                    {['ViewContent', 'AddToCart', 'Purchase', 'Lead'].map(event => (
                                        <label key={event} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: pixel.events.includes(event) ? 'var(--text-primary)' : 'var(--text-muted)', cursor: 'pointer' }}>
                                            <input 
                                                type="checkbox" 
                                                checked={pixel.events.includes(event)} 
                                                onChange={() => toggleEvent(pixel.id, event)} 
                                                style={{ accentColor: 'var(--primary-color)' }} 
                                            />
                                            {event}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end mt-6">
                    <button className="btn btn-primary" onClick={handleSave}>
                        <Save size={18} /> Save Configuration
                    </button>
                </div>
            </div>

            {/* Add New Pixel Modal */}
            {isAddModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="animate-fade-in" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--border-radius-lg)', width: '100%', maxWidth: '400px', boxShadow: 'var(--shadow-lg)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h2 style={{ margin: 0 }}>Add New Pixel</h2>
                            <button className="btn btn-ghost" onClick={() => setIsAddModalOpen(false)} style={{ padding: '0.5rem' }}>
                                <X size={20} />
                            </button>
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label className="form-label">Platform (contoh: Google, Pinterest, Meta)</label>
                            <input type="text" className="form-input" value={newPlatform} onChange={e => setNewPlatform(e.target.value)} placeholder="Google" />
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="form-label">ID Pixel</label>
                            <input type="text" className="form-input" value={newPixelId} onChange={e => setNewPixelId(e.target.value)} placeholder="123456789" />
                        </div>
                        
                        <div className="flex gap-2">
                            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setIsAddModalOpen(false)}>Batal</button>
                            <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleConfirmAdd}>Tambahkan</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
