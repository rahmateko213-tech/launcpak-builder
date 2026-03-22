import { useState } from 'react'
import { Sparkles, Copy as CopyIcon, Check, Wand2, MessageSquare } from 'lucide-react'

export default function AIPromptGen() {
    const [activeTab, setActiveTab] = useState('landing-page')
    const [productName, setProductName] = useState('')
    const [productDesc, setProductDesc] = useState('')
    const [framework, setFramework] = useState('AIDA')
    const [platform, setPlatform] = useState('TikTok')
    const [targetMarket, setTargetMarket] = useState('')
    const [tone, setTone] = useState('Antusias')

    const [isGenerating, setIsGenerating] = useState(false)
    const [result, setResult] = useState('')
    const [copied, setCopied] = useState(false)

    const handleGenerate = () => {
        setIsGenerating(true)
        setResult('')

        // Simulate API Call
        setTimeout(() => {
            setIsGenerating(false)
                const defaultName = productName || 'Produk/Layanan Terbaik'
                const defaultDesc = productDesc || 'Dapatkan solusi ampuh dan rasakan perubahan nyata untuk kebutuhan Anda.'
                
                if (activeTab === 'landing-page') {
                    setResult(`**Headline:** Rahasia Sukses dengan ${defaultName}!\n\n**Subheadline:** ${defaultDesc}\n\n**Benefit (Bullet Points):**\n✅ Solusi tepat untuk masalah Anda\n✅ Mudah digunakan dan praktis\n✅ Hasil terbukti nyata\n✅ Jangan lewatkan penawaran spesial ini\n\n**Call to Action:** Ambil Diskon 50% Hari Ini - Klik Pesan Sekarang!`)
                } else if (activeTab === 'ads-copy') {
                    setResult(`**Hook (3 Detik Pertama):** "Masih pusing cari solusi untuk masalahmu? Stop scroll dulu! Cobain ${defaultName}."\n\n**Body:** ${defaultDesc} Ini adalah hal yang kamu butuhkan untuk mencapai targetmu lebih cepat.\n\n**Call to Action:** Jangan tunggu makin parah, mumpung promo bundle lagi jalan. Check out sekarang sebelum kehabisan! 🔥✨`)
                } else if (activeTab === 'social-proof') {
                    const market = targetMarket || 'Pelanggan Setia'
                    setResult(`**Testimoni 1 (Singkat & Padat):**\n"Gila sih, awalnya ragu tapi setelah nyobain ${defaultName}, bener-bener kerasa bedanya. Recommended banget buat kalian yang punya masalah sama!" - *Budi, ${market}*\n\n**Testimoni 2 (${tone}):**\n"Jujur, nyesel kenapa nggak dari dulu pake ${defaultName}. ${defaultDesc} Semenjak rutin pakai, progress-nya kelihatan banget. Pelayanannya juga top, sukses terus!" - *Siti, ${market}*\n\n**Testimoni 3 (Berdasarkan Hasil):**\n"Hasilnya nyata! Dalam waktu singkat aja udah kelihatan perubahannya berkat ${defaultName}. Buat kalian yang masih ragu, mending langsung cobain aja sendiri. Nggak bakal nyesel." - *Andi, ${market}*`)
                } else {
                    setResult(`**Image Details:** A realistic ${framework} style vertical photo showing the product "${defaultName}". The concept reflects the benefit: "${defaultDesc}".\n\n**Lighting:** Bright morning natural light coming from a window side.\n**Background:** A very subtle, aesthetic blurred background with warm, cozy tones.\n**Style:** High-quality smartphone photography style, relatable, lifestyle.`)
                }
        }, 1500)
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(result)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="animate-fade-in flex-col gap-4" style={{ maxWidth: '1000px' }}>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-gradient">AI Gen-Lab</h1>
                    <p className="text-secondary">Generate high-converting copy and creative prompts instantly.</p>
                </div>
            </div>

            <div className="glass-panel" style={{ display: 'flex', overflow: 'hidden', minHeight: '600px' }}>

                {/* Sidebar Tabs */}
                <div style={{ width: '250px', background: 'var(--bg-color-soft)', borderRight: '1px solid var(--border-color)', padding: '1.5rem 1rem' }}>
                    <div className="flex-col gap-2">
                        <button
                            onClick={() => { setActiveTab('landing-page'); setResult('') }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '8px', cursor: 'pointer', background: activeTab === 'landing-page' ? 'rgba(99, 102, 241, 0.1)' : 'transparent', color: activeTab === 'landing-page' ? 'var(--primary-color)' : 'var(--text-secondary)', border: 'none', width: '100%', textAlign: 'left', fontWeight: activeTab === 'landing-page' ? 600 : 500 }}
                        >
                            <Sparkles size={18} /> Landing Page Copy
                        </button>
                        <button
                            onClick={() => { setActiveTab('ads-copy'); setResult('') }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '8px', cursor: 'pointer', background: activeTab === 'ads-copy' ? 'rgba(99, 102, 241, 0.1)' : 'transparent', color: activeTab === 'ads-copy' ? 'var(--primary-color)' : 'var(--text-secondary)', border: 'none', width: '100%', textAlign: 'left', fontWeight: activeTab === 'ads-copy' ? 600 : 500 }}
                        >
                            <Sparkles size={18} /> Social Ads Caption
                        </button>
                        <button
                            onClick={() => { setActiveTab('prompts'); setResult('') }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '8px', cursor: 'pointer', background: activeTab === 'prompts' ? 'rgba(99, 102, 241, 0.1)' : 'transparent', color: activeTab === 'prompts' ? 'var(--primary-color)' : 'var(--text-secondary)', border: 'none', width: '100%', textAlign: 'left', fontWeight: activeTab === 'prompts' ? 600 : 500 }}
                        >
                            <Wand2 size={18} /> Ads Creative Prompt
                        </button>
                        <button
                            onClick={() => { setActiveTab('social-proof'); setResult('') }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '8px', cursor: 'pointer', background: activeTab === 'social-proof' ? 'rgba(99, 102, 241, 0.1)' : 'transparent', color: activeTab === 'social-proof' ? 'var(--primary-color)' : 'var(--text-secondary)', border: 'none', width: '100%', textAlign: 'left', fontWeight: activeTab === 'social-proof' ? 600 : 500 }}
                        >
                            <MessageSquare size={18} /> Testimoni & Proof
                        </button>
                    </div>
                </div>

                {/* Action Panel */}
                <div style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3 style={{ margin: 0 }}>
                        {activeTab === 'landing-page' && 'Copywriting Builder'}
                        {activeTab === 'ads-copy' && 'Scroll-Stopping Ads Hooks'}
                        {activeTab === 'prompts' && 'AI Image/Video Prompts'}
                        {activeTab === 'social-proof' && 'Testimoni & Bukti Sosial'}
                    </h3>

                    <div className="form-group">
                        <label className="form-label">Nama Produk/Layanan</label>
                        <input className="form-input" placeholder="Misal: Serum Wajah Pencerah XYZ" value={productName} onChange={e => setProductName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Deskripsi Singkat / Benefit Utama</label>
                        <textarea className="form-input" style={{ minHeight: '100px', resize: 'vertical' }} placeholder="Tuliskan fitur atau benefit produk..." value={productDesc} onChange={e => setProductDesc(e.target.value)} />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                        {activeTab === 'landing-page' && (
                            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                                <label className="form-label">Framework</label>
                                <select className="form-input" value={framework} onChange={e => setFramework(e.target.value)}>
                                    <option value="AIDA">AIDA (Attention, Interest, Desire, Action)</option>
                                    <option value="PAS">PAS (Problem, Agitate, Solve)</option>
                                    <option value="Storytelling">Storytelling</option>
                                </select>
                            </div>
                        )}
                        {activeTab === 'ads-copy' && (
                            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                                <label className="form-label">Platform Iklan</label>
                                <select className="form-input" value={platform} onChange={e => setPlatform(e.target.value)}>
                                    <option value="TikTok">TikTok Ads (Short & Punchy)</option>
                                    <option value="Meta">Facebook/Instagram Ads (Detailed)</option>
                                </select>
                            </div>
                        )}
                        {activeTab === 'prompts' && (
                            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                                <label className="form-label">Creative Style</label>
                                <select className="form-input" value={framework} onChange={e => setFramework(e.target.value)}>
                                    <option value="UGC">UGC (User Generated Content) - Natural</option>
                                    <option value="Studio">Studio Professional</option>
                                    <option value="Dramatic">Dramatic Lighting</option>
                                </select>
                            </div>
                        )}
                        {activeTab === 'social-proof' && (
                            <>
                                <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                                    <label className="form-label">Target Profesi/Pekerjaan</label>
                                    <input className="form-input" placeholder="Misal: Mahasiswa, Ibu Rumah Tangga" value={targetMarket} onChange={e => setTargetMarket(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                                    <label className="form-label">Gaya Bahasa</label>
                                    <select className="form-input" value={tone} onChange={e => setTone(e.target.value)}>
                                        <option value="Antusias">Antusias & Emosional</option>
                                        <option value="Santai">Santai & Kekinian</option>
                                        <option value="Profesional">Formal & Profesional</option>
                                    </select>
                                </div>
                            </>
                        )}
                        <div>
                            <button className="btn btn-primary" onClick={handleGenerate} disabled={isGenerating}>
                                {isGenerating ? <span className="flex items-center gap-2"><div style={{ width: '16px', height: '16px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div> Generating...</span> : <span className="flex items-center gap-2"><Sparkles size={18} /> Generate Input</span>}
                            </button>
                        </div>
                    </div>

                    {/* Result Output Area */}
                    <div style={{ marginTop: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-secondary" style={{ fontSize: '0.875rem', fontWeight: 600 }}>Hasil Generator:</span>
                            {result && (
                                <button onClick={handleCopy} className="btn btn-ghost" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
                                    {copied ? <Check size={16} color="var(--secondary-color)" /> : <CopyIcon size={16} />}
                                    {copied ? 'Copied!' : 'Copy'}
                                </button>
                            )}
                        </div>
                        <div style={{ flex: 1, background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-sm)', padding: '1rem', color: result ? 'var(--text-primary)' : 'var(--text-muted)', whiteSpace: 'pre-wrap', fontStyle: result ? 'normal' : 'italic', minHeight: '200px', overflowY: 'auto' }}>
                            {result || "Hasil dari AI akan muncul di sini. Coba isi form di atas lalu klik Generate."}
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}
