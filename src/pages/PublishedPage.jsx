import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MessageCircle, CheckCircle, ShoppingCart, HelpCircle } from 'lucide-react'

export default function PublishedPage() {
    const { id } = useParams()
    const [elements, setElements] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Mock fetching data from a database using localStorage
        const savedData = localStorage.getItem(`published_page_${id}`)
        if (savedData) {
            try {
                setElements(JSON.parse(savedData))
            } catch (e) {
                console.error("Error parsing saved page data", e)
            }
        }
        setLoading(false)
    }, [id])

    if (loading) {
        return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>
    }

    if (!elements.length) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', background: '#f8fafc' }}>
                <h1 style={{ color: '#0f172a' }}>Halaman Tidak Ditemukan</h1>
                <p style={{ color: '#64748b' }}>Halaman yang Anda cari belum di-publish atau tidak ada.</p>
                <Link to="/" style={{ padding: '0.8rem 1.5rem', background: 'var(--primary-color)', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>Kembali ke Beranda</Link>
            </div>
        )
    }

    return (
        <div style={{ width: '100%', minHeight: '100vh', background: '#ffffff', display: 'flex', justifyContent: 'center' }}>
            {/* Main Container - restricts max width for readability like a real landing page */}
            <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', padding: '0' }}>
                {elements.map(el => (
                    <div key={el.id} style={{ padding: '1rem 1.5rem' }}>
                        {el.type === 'text' && (
                            el.props.type === 'h1' ? <h1 style={{ textAlign: el.props.align, color: el.props.color, fontSize: '2.5rem', fontWeight: 800, margin: 0, lineHeight: 1.2 }}>{el.props.text}</h1> :
                                <p style={{ textAlign: el.props.align, color: el.props.color, fontSize: '1.1rem', margin: 0, lineHeight: 1.6 }}>{el.props.text}</p>
                        )}

                        {el.type === 'image' && (
                            <img src={el.props.src} alt={el.props.alt || 'Image'} style={{ width: '100%', borderRadius: el.props.radius, display: 'block', height: 'auto', objectFit: 'contain' }} />
                        )}

                        {el.type === 'button' && (
                            <a href={el.props.link !== '#' ? el.props.link : undefined} style={{ textDecoration: 'none' }}>
                                <button style={{ width: '100%', padding: '1rem', background: el.props.bg, color: el.props.color, borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                                    onMouseOut={(e) => e.target.style.transform = 'none'}
                                >
                                    {el.props.text}
                                </button>
                            </a>
                        )}

                        {el.type === 'whatsapp' && (
                            <a href={`https://wa.me/${el.props.number}?text=${encodeURIComponent(el.props.message || '')}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                <button style={{ width: '100%', padding: '1rem', background: '#25D366', color: '#ffffff', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                                    <MessageCircle size={24} /> {el.props.text}
                                </button>
                            </a>
                        )}

                        {el.type === 'form' && (
                            <div style={{ background: '#f8fafc', padding: '2rem 1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', textAlign: 'center', color: '#0f172a' }}>{el.props.title}</h3>
                                <form onSubmit={(e) => { e.preventDefault(); alert('Pemesanan berhasil!'); }}>
                                    {el.props.fields.map(field => (
                                        <div key={field} style={{ marginBottom: '1.2rem' }}>
                                            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: '#475569', fontWeight: 500 }}>{field}</label>
                                            <input type="text" style={{ width: '100%', padding: '0.8rem', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '1rem' }} placeholder={`Masukkan ${field}...`} required />
                                        </div>
                                    ))}
                                    <button type="submit" style={{ width: '100%', padding: '1rem', background: 'var(--primary-color)', color: '#ffffff', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', marginTop: '1rem', cursor: 'pointer' }}>Submit Data</button>
                                </form>
                            </div>
                        )}

                        {el.type === 'benefits' && (
                            <div style={{ background: el.props.bg, padding: '2rem 1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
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
                            <div style={{ background: el.props.bg, padding: '2rem 1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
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
                                <button style={{ width: '100%', padding: '1rem', background: el.props.bg, color: el.props.color, borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                                    onMouseOut={(e) => e.target.style.transform = 'none'}
                                >
                                    <ShoppingCart size={24} /> {el.props.text}
                                </button>
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
