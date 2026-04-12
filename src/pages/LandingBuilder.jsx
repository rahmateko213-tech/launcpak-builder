import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Type, Image as ImageIcon, MessageCircle, FormInput, TextSelect, Move, Trash2, Globe, Eye, CheckCircle, HelpCircle, ShoppingCart, ChevronUp, ChevronDown, PanelLeftClose, PanelRightClose, PanelLeftOpen, PanelRightOpen, GripVertical } from 'lucide-react'
import './LandingBuilder.css'

export default function LandingBuilder() {
    const location = useLocation()

    const [elements, setElements] = useState(() => {
        if (location.state?.templateElements) {
            return location.state.templateElements;
        }
        return [
            { id: '1', type: 'text', props: { text: 'Headline yang Menjual', type: 'h1', align: 'center', color: '#0f172a' } },
            { id: '2', type: 'text', props: { text: 'Subheadline yang menjelaskan benefit utama produk secara singkat dan jelas.', type: 'p', align: 'center', color: '#64748b' } },
        ]
    })
    const [selectedId, setSelectedId] = useState(null)
    const [leftPanelOpen, setLeftPanelOpen] = useState(true)
    const [rightPanelOpen, setRightPanelOpen] = useState(true)

    const addElement = (type) => {
        const newId = Date.now().toString()
        let initialProps = {}

        if (type === 'text') initialProps = { text: 'New Text Block', type: 'p', align: 'left', color: '#0f172a' }
        if (type === 'image') initialProps = { src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80', alt: 'Product Image', radius: '8px' }
        if (type === 'button') initialProps = { text: 'Beli Sekarang', link: '#', bg: '#6366f1', color: '#ffffff' }
        if (type === 'whatsapp') initialProps = { text: 'Chat WhatsApp', number: '6281234567890', message: 'Halo admin, saya mau order.' }
        if (type === 'form') initialProps = { title: 'Form Pemesanan', fields: ['Nama', 'No WhatsApp'] }
        if (type === 'benefits') initialProps = {
            title: 'Keunggulan Produk Kami',
            items: ['Membantu mencerahkan dan melembabkan', 'Dibuat dari bahan alami berkualitas', 'Tidak menimbulkan iritasi', 'Sudah bersertifikat BPOM'],
            bg: '#f8fafc',
            color: '#0f172a'
        }
        if (type === 'faq') initialProps = {
            title: 'Frequently Asked Questions',
            questions: [
                { q: 'Apakah produk ini aman?', a: 'Ya, produk kami 100% aman dan bersertifikat.' },
                { q: 'Bagaimana cara pakainya?', a: 'Gunakan 2x sehari pagi dan malam.' }
            ],
            bg: '#ffffff',
            color: '#0f172a'
        }
        if (type === 'payment_link') initialProps = { text: 'Bayar Sekarang', link: '#', bg: '#10b981', color: '#ffffff' }

        setElements([...elements, { id: newId, type, props: initialProps }])
    }

    const updateProp = (key, value) => {
        if (!selectedId) return
        setElements(elements.map(el => el.id === selectedId ? { ...el, props: { ...el.props, [key]: value } } : el))
    }

    const removeElement = (id) => {
        setElements(elements.filter(el => el.id !== id))
        if (selectedId === id) setSelectedId(null)
    }

    // Move element up/down in the list
    const moveElement = (id, direction) => {
        const idx = elements.findIndex(el => el.id === id)
        if (idx === -1) return
        if (direction === 'up' && idx === 0) return
        if (direction === 'down' && idx === elements.length - 1) return

        const newElements = [...elements]
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1
            ;[newElements[idx], newElements[swapIdx]] = [newElements[swapIdx], newElements[idx]]
        setElements(newElements)
    }

    const handlePublish = () => {
        const pageId = Date.now().toString()
        localStorage.setItem(`published_page_${pageId}`, JSON.stringify(elements))
        setPublishedUrl(`${window.location.origin}/p/${pageId}`)
        setPublishModalOpen(true)
    }

    const selectedElement = elements.find(el => el.id === selectedId)

    const [isPreviewing, setIsPreviewing] = useState(false)
    const [publishModalOpen, setPublishModalOpen] = useState(false)
    const [publishedUrl, setPublishedUrl] = useState('')

    // Element type label helper
    const getElementLabel = (type) => {
        const labels = { text: 'Text', image: 'Image', button: 'CTA Button', whatsapp: 'WhatsApp', form: 'Form', benefits: 'Benefits', faq: 'FAQ', payment_link: 'Payment' }
        return labels[type] || type
    }

    return (
        <div className="animate-fade-in builder-fullscreen-wrap">

            {/* Builder Topbar */}
            <div className="builder-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                        className={`btn-panel-toggle ${leftPanelOpen ? 'active' : ''}`}
                        onClick={() => setLeftPanelOpen(!leftPanelOpen)}
                        title={leftPanelOpen ? 'Sembunyikan Elemen' : 'Tampilkan Elemen'}
                    >
                        {leftPanelOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
                    </button>
                    <h2 style={{ fontSize: '1.1rem', margin: 0 }}>LP Builder</h2>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button
                        className={`btn-panel-toggle ${rightPanelOpen ? 'active' : ''}`}
                        onClick={() => setRightPanelOpen(!rightPanelOpen)}
                        title={rightPanelOpen ? 'Sembunyikan Settings' : 'Tampilkan Settings'}
                    >
                        {rightPanelOpen ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
                    </button>
                    <button className="btn btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setIsPreviewing(true)}><Eye size={16} /> Preview</button>
                    <button className="btn btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }} onClick={handlePublish}><Globe size={16} /> Publish</button>
                </div>
            </div>

            <div className="builder-content-wrap">
                {/* Left Panel - Elements */}
                <div className={`builder-left-panel ${leftPanelOpen ? '' : 'collapsed'}`}>
                    <h3 style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>Tambahkan Elemen</h3>
                    <div className="builder-element-grid">
                        <button className="builder-add-btn" onClick={() => addElement('text')}><Type size={16} /><span>Text</span></button>
                        <button className="builder-add-btn" onClick={() => addElement('image')}><ImageIcon size={16} /><span>Image</span></button>
                        <button className="builder-add-btn" onClick={() => addElement('button')}><TextSelect size={16} /><span>CTA</span></button>
                        <button className="builder-add-btn" onClick={() => addElement('whatsapp')}><MessageCircle size={16} /><span>WhatsApp</span></button>
                        <button className="builder-add-btn" onClick={() => addElement('form')}><FormInput size={16} /><span>Form</span></button>
                        <button className="builder-add-btn" onClick={() => addElement('benefits')}><CheckCircle size={16} /><span>Benefit</span></button>
                        <button className="builder-add-btn" onClick={() => addElement('faq')}><HelpCircle size={16} /><span>FAQ</span></button>
                        <button className="builder-add-btn" onClick={() => addElement('payment_link')}><ShoppingCart size={16} /><span>Bayar</span></button>
                    </div>

                    {/* Element Layer List */}
                    <h3 style={{ fontSize: '0.9rem', marginTop: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Layer Elemen</h3>
                    <div className="builder-layer-list">
                        {elements.map((el, idx) => (
                            <div
                                key={el.id}
                                className={`builder-layer-item ${selectedId === el.id ? 'active' : ''}`}
                                onClick={() => setSelectedId(el.id)}
                            >
                                <GripVertical size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                                <span className="builder-layer-label">{getElementLabel(el.type)}</span>
                                <div className="builder-layer-actions">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'up') }}
                                        disabled={idx === 0}
                                        title="Geser ke atas"
                                    >
                                        <ChevronUp size={14} />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'down') }}
                                        disabled={idx === elements.length - 1}
                                        title="Geser ke bawah"
                                    >
                                        <ChevronDown size={14} />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeElement(el.id) }}
                                        className="builder-layer-delete"
                                        title="Hapus elemen"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Center Panel - Canvas */}
                <div className="builder-center-panel">
                    {/* Responsive Canvas Container */}
                    <div className="builder-canvas">
                        {elements.length === 0 && <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '4rem' }}>Canvas kosong. Tambahkan elemen dari panel kiri.</p>}

                        {elements.map((el, idx) => (
                            <div
                                key={el.id}
                                onClick={() => setSelectedId(el.id)}
                                className={`builder-canvas-element ${selectedId === el.id ? 'selected' : ''}`}
                            >
                                {/* Element toolbar overlay on select */}
                                {selectedId === el.id && (
                                    <div className="builder-element-toolbar">
                                        <span className="builder-element-toolbar-label">{getElementLabel(el.type)}</span>
                                        <div className="builder-element-toolbar-actions">
                                            <button onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'up') }} disabled={idx === 0} title="Geser ke atas"><ChevronUp size={14} /></button>
                                            <button onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'down') }} disabled={idx === elements.length - 1} title="Geser ke bawah"><ChevronDown size={14} /></button>
                                            <button onClick={(e) => { e.stopPropagation(); removeElement(el.id) }} className="danger" title="Hapus"><Trash2 size={14} /></button>
                                        </div>
                                    </div>
                                )}

                                {/* Render Logic based on MVP implementation */}
                                {el.type === 'text' && (
                                    <>
                                        {el.props.type === 'h1' ? <h1 style={{ textAlign: el.props.align, color: el.props.color, fontSize: '2rem', fontWeight: 800, margin: 0 }}>{el.props.text}</h1> :
                                            <p style={{ textAlign: el.props.align, color: el.props.color, fontSize: '1rem', margin: 0 }}>{el.props.text}</p>}
                                    </>
                                )}

                                {el.type === 'image' && (
                                    <img src={el.props.src} alt={el.props.alt} style={{ width: '100%', borderRadius: el.props.radius, display: 'block', height: 'auto', objectFit: 'contain' }} />
                                )}

                                {el.type === 'button' && (
                                    <button style={{ width: '100%', padding: '0.8rem', background: el.props.bg, color: el.props.color, borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none' }}>{el.props.text}</button>
                                )}

                                {el.type === 'whatsapp' && (
                                    <button style={{ width: '100%', padding: '0.8rem', background: '#25D366', color: '#ffffff', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                        <MessageCircle size={20} /> {el.props.text}
                                    </button>
                                )}

                                {el.type === 'form' && (
                                    <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', textAlign: 'center', color: '#0f172a' }}>{el.props.title}</h3>
                                        {el.props.fields.map(field => (
                                            <div key={field} style={{ marginBottom: '1rem' }}>
                                                <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem', color: '#475569' }}>{field}</label>
                                                <input type="text" style={{ width: '100%', padding: '0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px' }} placeholder={`Masukkan ${field}...`} readOnly />
                                            </div>
                                        ))}
                                        <button style={{ width: '100%', padding: '0.8rem', background: 'var(--primary-color)', color: '#ffffff', borderRadius: '8px', fontWeight: 'bold', border: 'none', marginTop: '0.5rem' }}>Submit Data</button>
                                    </div>
                                )}

                                {el.type === 'benefits' && (
                                    <div style={{ background: el.props.bg, padding: '1.5rem', borderRadius: '12px' }}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', textAlign: 'center', color: el.props.color }}>{el.props.title}</h3>
                                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                            {el.props.items.map((item, idx) => (
                                                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: el.props.color }}>
                                                    <span style={{ color: 'var(--primary-color)', marginTop: '2px' }}><CheckCircle size={18} /></span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {el.type === 'faq' && (
                                    <div style={{ background: el.props.bg, padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', textAlign: 'center', color: el.props.color }}>{el.props.title}</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {el.props.questions.map((item, idx) => (
                                                <div key={idx} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>
                                                    <h4 style={{ margin: '0 0 0.5rem 0', color: el.props.color, fontSize: '1rem' }}>{item.q}</h4>
                                                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>{item.a}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {el.type === 'payment_link' && (
                                    <button style={{ width: '100%', padding: '0.8rem', background: el.props.bg, color: el.props.color, borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                        <ShoppingCart size={20} /> {el.props.text}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Panel - Settings */}
                <div className={`builder-right-panel ${rightPanelOpen ? '' : 'collapsed'}`}>
                    <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Pengaturan Elemen</h3>

                    {!selectedElement && <p className="text-muted" style={{ fontSize: '0.8rem' }}>Klik elemen di canvas untuk mengubah pengaturan.</p>}

                    {selectedElement && selectedElement.type === 'text' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Teks</label>
                                <textarea className="form-input" value={selectedElement.props.text} onChange={e => updateProp('text', e.target.value)} rows={4} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tipe</label>
                                <select className="form-input" value={selectedElement.props.type} onChange={e => updateProp('type', e.target.value)}>
                                    <option value="h1">Heading 1</option>
                                    <option value="p">Paragraph</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Warna Teks (Hex)</label>
                                <input type="text" className="form-input" value={selectedElement.props.color} onChange={e => updateProp('color', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Align</label>
                                <select className="form-input" value={selectedElement.props.align} onChange={e => updateProp('align', e.target.value)}>
                                    <option value="left">Left</option>
                                    <option value="center">Center</option>
                                    <option value="right">Right</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {selectedElement && selectedElement.type === 'image' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Image URL / Upload Image</label>
                                <input type="text" className="form-input" value={selectedElement.props.src} onChange={e => updateProp('src', e.target.value)} placeholder="https://..." />
                                <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <span className="text-secondary" style={{ fontSize: '0.8rem' }}>Atau upload / ambil foto:</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        capture="environment"
                                        onChange={(e) => {
                                            const file = e.target.files[0]
                                            if (file) {
                                                const reader = new FileReader()
                                                reader.onloadend = () => {
                                                    updateProp('src', reader.result)
                                                }
                                                reader.readAsDataURL(file)
                                            }
                                        }}
                                        style={{ fontSize: '0.8rem', width: '100%' }}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Border Radius</label>
                                <input type="text" className="form-input" value={selectedElement.props.radius} onChange={e => updateProp('radius', e.target.value)} />
                            </div>
                        </div>
                    )}

                    {selectedElement && selectedElement.type === 'button' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Teks Tombol</label>
                                <input type="text" className="form-input" value={selectedElement.props.text} onChange={e => updateProp('text', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Warna Background</label>
                                <input type="text" className="form-input" value={selectedElement.props.bg} onChange={e => updateProp('bg', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Link/URL</label>
                                <input type="text" className="form-input" value={selectedElement.props.link} onChange={e => updateProp('link', e.target.value)} />
                            </div>
                        </div>
                    )}

                    {selectedElement && selectedElement.type === 'whatsapp' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Teks Tombol</label>
                                <input type="text" className="form-input" value={selectedElement.props.text} onChange={e => updateProp('text', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Nomor WhatsApp</label>
                                <input type="text" className="form-input" value={selectedElement.props.number} onChange={e => updateProp('number', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Pesan Otomatis</label>
                                <textarea className="form-input" value={selectedElement.props.message} onChange={e => updateProp('message', e.target.value)} rows={3} />
                            </div>
                        </div>
                    )}

                    {selectedElement && selectedElement.type === 'form' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Judul Form</label>
                                <input type="text" className="form-input" value={selectedElement.props.title} onChange={e => updateProp('title', e.target.value)} />
                            </div>
                            {/* Simplified mock form editor */}
                            <p className="text-secondary" style={{ fontSize: '0.8rem' }}>*Field editor simplified for MVP. Current fields: Nama, No WhatsApp.</p>
                        </div>
                    )}

                    {selectedElement && selectedElement.type === 'benefits' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Judul Block</label>
                                <input type="text" className="form-input" value={selectedElement.props.title} onChange={e => updateProp('title', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Daftar Keunggulan (1 per baris)</label>
                                <textarea className="form-input" value={selectedElement.props.items.join('\n')} onChange={e => updateProp('items', e.target.value.split('\n'))} rows={6} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Warna Background (Hex)</label>
                                <input type="text" className="form-input" value={selectedElement.props.bg} onChange={e => updateProp('bg', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Warna Teks (Hex)</label>
                                <input type="text" className="form-input" value={selectedElement.props.color} onChange={e => updateProp('color', e.target.value)} />
                            </div>
                        </div>
                    )}

                    {selectedElement && selectedElement.type === 'faq' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Judul FAQ</label>
                                <input type="text" className="form-input" value={selectedElement.props.title} onChange={e => updateProp('title', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Daftar Pertanyaan (Q|A - 1 per baris)</label>
                                <textarea className="form-input" value={selectedElement.props.questions.map(q => `${q.q}|${q.a}`).join('\n')}
                                    onChange={e => {
                                        const lines = e.target.value.split('\n');
                                        const newQuestions = lines.map(line => {
                                            const parts = line.split('|');
                                            return { q: parts[0] || '', a: parts.slice(1).join('|') || '' };
                                        });
                                        updateProp('questions', newQuestions);
                                    }} rows={6} placeholder="Pertanyaan|Jawaban" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Warna Background (Hex)</label>
                                <input type="text" className="form-input" value={selectedElement.props.bg} onChange={e => updateProp('bg', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Warna Teks (Hex)</label>
                                <input type="text" className="form-input" value={selectedElement.props.color} onChange={e => updateProp('color', e.target.value)} />
                            </div>
                        </div>
                    )}

                    {selectedElement && selectedElement.type === 'payment_link' && (
                        <div className="flex-col gap-4">
                            <div className="form-group">
                                <label className="form-label">Teks Tombol Pembayaran</label>
                                <input type="text" className="form-input" value={selectedElement.props.text} onChange={e => updateProp('text', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Warna Background</label>
                                <input type="text" className="form-input" value={selectedElement.props.bg} onChange={e => updateProp('bg', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Link Checkout / Gateway</label>
                                <input type="text" className="form-input" value={selectedElement.props.link} onChange={e => updateProp('link', e.target.value)} />
                            </div>
                        </div>
                    )}

                </div>
            </div>

            {/* Preview Overlay */}
            {isPreviewing && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: '#f8fafc', zIndex: 1000, overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '100%', padding: '1rem', background: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 1010, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ margin: 0 }}>Preview Mode</h3>
                        <button className="btn btn-primary" onClick={() => setIsPreviewing(false)}>Tutup Preview</button>
                    </div>
                    <div style={{ width: '100%', maxWidth: '800px', background: '#ffffff', minHeight: '100vh', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', marginTop: '2rem', padding: '0', paddingBottom: '4rem' }}>
                        {elements.map(el => (
                            <div key={el.id} style={{ padding: '1rem 1.5rem' }}>
                                {el.type === 'text' && (
                                    el.props.type === 'h1' ? <h1 style={{ textAlign: el.props.align, color: el.props.color, fontSize: '2.5rem', fontWeight: 800, margin: 0, lineHeight: 1.2 }}>{el.props.text}</h1> :
                                        <p style={{ textAlign: el.props.align, color: el.props.color, fontSize: '1.1rem', margin: 0, lineHeight: 1.6 }}>{el.props.text}</p>
                                )}
                                {el.type === 'image' && (
                                    <img src={el.props.src} alt={el.props.alt} style={{ width: '100%', borderRadius: el.props.radius, display: 'block', height: 'auto', objectFit: 'contain' }} />
                                )}
                                {el.type === 'button' && (
                                    <button style={{ width: '100%', padding: '1rem', background: el.props.bg, color: el.props.color, borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', cursor: 'pointer' }}>{el.props.text}</button>
                                )}
                                {el.type === 'whatsapp' && (
                                    <button style={{ width: '100%', padding: '1rem', background: '#25D366', color: '#ffffff', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                        <MessageCircle size={24} /> {el.props.text}
                                    </button>
                                )}
                                {el.type === 'form' && (
                                    <div style={{ background: '#f8fafc', padding: '2rem 1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                                        <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', textAlign: 'center', color: '#0f172a' }}>{el.props.title}</h3>
                                        {el.props.fields.map(field => (
                                            <div key={field} style={{ marginBottom: '1.2rem' }}>
                                                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: '#475569', fontWeight: 500 }}>{field}</label>
                                                <input type="text" style={{ width: '100%', padding: '0.8rem', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '1rem' }} placeholder={`Masukkan ${field}...`} readOnly />
                                            </div>
                                        ))}
                                        <button style={{ width: '100%', padding: '1rem', background: 'var(--primary-color)', color: '#ffffff', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', marginTop: '1rem', cursor: 'pointer' }}>Submit Data</button>
                                    </div>
                                )}

                                {el.type === 'benefits' && (
                                    <div style={{ background: el.props.bg, padding: '2rem 1.5rem', borderRadius: '16px' }}>
                                        <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', textAlign: 'center', color: el.props.color }}>{el.props.title}</h3>
                                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {el.props.items.map((item, idx) => (
                                                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: el.props.color, fontSize: '1.1rem' }}>
                                                    <span style={{ color: 'var(--primary-color)', marginTop: '2px' }}><CheckCircle size={20} /></span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {el.type === 'faq' && (
                                    <div style={{ background: el.props.bg, padding: '2rem 1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                                        <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', textAlign: 'center', color: el.props.color }}>{el.props.title}</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                            {el.props.questions.map((item, idx) => (
                                                <div key={idx} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
                                                    <h4 style={{ margin: '0 0 0.5rem 0', color: el.props.color, fontSize: '1.1rem' }}>{item.q}</h4>
                                                    <p style={{ margin: 0, color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>{item.a}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {el.type === 'payment_link' && (
                                    <a href={el.props.link !== '#' ? el.props.link : undefined} style={{ textDecoration: 'none' }} target="_blank" rel="noopener noreferrer">
                                        <button style={{ width: '100%', padding: '1rem', background: el.props.bg, color: el.props.color, borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                                            <ShoppingCart size={24} /> {el.props.text}
                                        </button>
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Publish Modal */}
            {publishModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="animate-fade-in" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--border-radius-lg)', width: '100%', maxWidth: '400px', boxShadow: 'var(--shadow-lg)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>
                            <Globe size={48} />
                        </div>
                        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Berhasil di-Publish!</h2>
                        <p className="text-secondary" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Landing page Anda sudah aktif dan bisa diakses oleh publik.</p>

                        <div style={{ background: 'var(--bg-color-soft)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--border-color)' }}>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '80%' }}>{publishedUrl}</span>
                            <button className="btn btn-ghost" onClick={() => { navigator.clipboard.writeText(publishedUrl); alert('URL disalin!') }} style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Copy</button>
                        </div>

                        <div className="flex gap-2">
                            <a href={publishedUrl} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textDecoration: 'none' }}>
                                <button className="btn btn-secondary" style={{ width: '100%' }}>Kunjungi</button>
                            </a>
                            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setPublishModalOpen(false)}>Tutup</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}
