import { useState } from 'react'
import { Filter, Eye, Copy, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const categories = ['All', 'Skincare', 'Fashion', 'Digital Product', 'Affiliate', 'Webinar']

const templates = [
    { id: 1, name: 'Minimalist Skincare', category: 'Skincare', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400',
      elements: [
          { id: 't1_1', type: 'image', props: { src: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600', alt: 'Hero Product', radius: '16px' } },
          { id: 't1_2', type: 'text', props: { text: 'Glow Serum Extrait', type: 'h1', align: 'center', color: '#0f172a' } },
          { id: 't1_3', type: 'text', props: { text: 'Solusi kulit kusam dan kusam cerah dalam 7 hari pemakaian.', type: 'p', align: 'center', color: '#64748b' } },
          { id: 't1_4', type: 'benefits', props: { title: 'Keunggulan Produk', items: ['Mencerahkan kulit seketika', 'Menyamarkan noda hitam', 'Melembabkan seharian (Hyaluronic Acid)'], bg: '#f8fafc', color: '#0f172a' } },
          { id: 't1_5', type: 'payment_link', props: { text: 'Beli Sekarang (Diskon 20%)', link: '#', bg: '#000000', color: '#ffffff' } }
      ]
    },
    { id: 2, name: 'High-Convert Fashion', category: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=400',
      elements: [
          { id: 't2_1', type: 'text', props: { text: 'Tampil Kasual & Elegan', type: 'h1', align: 'center', color: '#333333' } },
          { id: 't2_2', type: 'image', props: { src: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=600', alt: 'Fashion Model', radius: '0px' } },
          { id: 't2_3', type: 'button', props: { text: 'Lihat Katalog Koleksi Kami', link: '#', bg: '#d946ef', color: '#ffffff' } }
      ]
    },
    { id: 3, name: 'E-Course Masterclass', category: 'Digital Product', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400',
      elements: [
          { id: 't3_1', type: 'text', props: { text: 'Masterclass Developer Web', type: 'h1', align: 'left', color: '#1e3a8a' } },
          { id: 't3_2', type: 'text', props: { text: 'Pelajari cara membuat website dari nol hingga bisa mendapatkan penghasilan $1,000/bulan.', type: 'p', align: 'left', color: '#475569' } },
          { id: 't3_3', type: 'faq', props: { title: 'FAQ Masterclass', questions: [{q:'Apakah untuk pemula?', a:'Materi didesain step-by-step untuk awam sekalipun.'}, {q:'Berapa lama aksesnya?', a:'Akses seumur hidup 100% dan update materi otomatis.'}], bg: '#f1f5f9', color: '#1e293b' } },
          { id: 't3_4', type: 'whatsapp', props: { text: 'Konsultasi Program', number: '628123456789', message: 'Halo kak, saya mau tanya program masterclass webnya' } }
      ]
    },
    { id: 4, name: 'Tiktok Affiliate Linktree', category: 'Affiliate', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400',
      elements: [
          { id: 't4_1', type: 'image', props: { src: 'https://images.unsplash.com/photo-1628157588553-5eeea00af15c?auto=format&fit=crop&q=80&w=200', alt: 'Profile', radius: '50%' } },
          { id: 't4_2', type: 'text', props: { text: '@UserAffiliate', type: 'h1', align: 'center', color: '#000000' } },
          { id: 't4_3', type: 'text', props: { text: 'Rekomendasi barang aesthetic & outfit kekinian!', type: 'p', align: 'center', color: '#666666' } },
          { id: 't4_4', type: 'button', props: { text: 'Spatula Silikon Anti Gores', link: '#', bg: '#000000', color: '#ffffff' } },
          { id: 't4_5', type: 'button', props: { text: 'Tas Selempang Wanita Mewah', link: '#', bg: '#000000', color: '#ffffff' } },
          { id: 't4_6', type: 'button', props: { text: 'Lampu Belajar Portable', link: '#', bg: '#000000', color: '#ffffff' } }
      ]
    },
    { id: 5, name: 'Ultimate Webinar Reg', category: 'Webinar', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400',
      elements: [
          { id: 't5_1', type: 'text', props: { text: 'Zoom Series: Scalable Startup', type: 'h1', align: 'center', color: '#0f172a' } },
          { id: 't5_2', type: 'text', props: { text: 'Strategi membawa bisnis Anda dari skala UMKM menjadi Enterprise.', type: 'p', align: 'center', color: '#64748b' } },
          { id: 't5_3', type: 'form', props: { title: 'Daftar Webinar Gratis', fields: ['Nama Lengkap', 'Email', 'No Telepon'] } }
      ]
    },
    { id: 6, name: 'Beauty Serum Promo', category: 'Skincare', image: 'https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?auto=format&fit=crop&q=80&w=400',
      elements: [
          { id: 't6_1', type: 'image', props: { src: 'https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?auto=format&fit=crop&q=80&w=600', alt: 'Promo Image', radius: '8px' } },
          { id: 't6_2', type: 'text', props: { text: 'Flash Sale Hari Ini Saja!', type: 'h1', align: 'center', color: '#dc2626' } },
          { id: 't6_3', type: 'payment_link', props: { text: 'Ambil Promo Sekarang', link: '#', bg: '#dc2626', color: '#ffffff' } }
      ]
    }
]

export default function TemplateMarketplace() {
    const navigate = useNavigate()
    const [activeCategory, setActiveCategory] = useState('All')

    const filteredTemplates = activeCategory === 'All'
        ? templates
        : templates.filter(t => t.category === activeCategory)

    return (
        <div className="animate-fade-in flex-col gap-4">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h1 className="text-gradient">Template Marketplace</h1>
                    <p className="text-secondary">Start with a high-converting design curated by experts.</p>
                </div>
                <button className="btn btn-secondary">
                    <Filter size={18} /> Filters
                </button>
            </div>

            {/* Category Pills */}
            <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: '1rem' }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ borderRadius: '20px', padding: '0.4rem 1rem' }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                {filteredTemplates.map(template => (
                    <div key={template.id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ position: 'relative', height: '200px', background: `url(${template.image}) center/cover` }}>
                            <div
                                className="template-overlay"
                                style={{
                                    position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
                                    opacity: 0, transition: 'var(--transition)'
                                }}
                            >
                                <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><Eye size={18} /></button>
                                <button className="btn btn-primary" onClick={() => navigate('/builder', { state: { templateElements: template.elements } })}><Copy size={18} /> Use Template</button>
                            </div>
                        </div>

                        <div style={{ padding: '1.25rem' }}>
                            <span className="text-secondary" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                {template.category}
                            </span>
                            <h3 style={{ margin: '0.25rem 0', fontSize: '1.1rem' }}>{template.name}</h3>
                            <div className="flex items-center gap-1 mt-2 text-muted" style={{ fontSize: '0.8rem' }}>
                                <CheckCircle2 size={14} color="var(--secondary-color)" /> Conversion Optimized
                            </div>
                        </div>


                    </div>
                ))}
            </div>
        </div>
    )
}
