import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ nama: '', email: '', pesan: '' })
  const [sent, setSent] = useState(false)

  const contacts = [
    { icon: '📧', label: 'Email', value: 'riswandaputra03@gmail.com' },
    { icon: '🎓', label: 'Universitas', value: 'Universitas Muhammadiyah Yogyakarta' },
    { icon: '📍', label: 'Lokasi', value: 'Yogyakarta, Indonesia' },
    { icon: '💼', label: 'GitHub', value: 'github.com/riswandap' },
  ]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (!form.nama || !form.email || !form.pesan) return
    setSent(true)
    setForm({ nama: '', email: '', pesan: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="kontak" className="py-24 px-6 bg-netflix-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="font-body text-netflix-red text-sm tracking-widest uppercase mb-2">— Get In Touch</p>
          <h2 className="font-sans text-5xl text-white tracking-widest">KONTAK</h2>
          <div className="w-16 h-1 bg-netflix-red mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <p className="font-body text-gray-300 text-base leading-relaxed mb-8">
              Tertarik untuk berkolaborasi atau sekadar ingin berkenalan? Jangan ragu untuk menghubungi saya!
            </p>
            <div className="space-y-4">
              {contacts.map((c) => (
                <div key={c.label} className="flex items-center gap-4 p-4 bg-netflix-card border border-gray-800 rounded-lg hover:border-netflix-red transition-colors duration-300">
                  <span className="text-2xl">{c.icon}</span>
                  <div>
                    <p className="font-body text-gray-500 text-xs uppercase tracking-widest">{c.label}</p>
                    <p className="font-body text-white text-sm">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-netflix-card border border-gray-800 rounded-lg p-8">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 rounded-full bg-green-900 flex items-center justify-center mb-4">
                  <span className="text-3xl">✓</span>
                </div>
                <p className="font-body text-white font-semibold text-lg mb-2">Pesan Terkirim!</p>
                <p className="font-body text-gray-400 text-sm">Terima kasih, saya akan segera membalas.</p>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <label className="font-body text-gray-400 text-xs uppercase tracking-widest block mb-2">Nama</label>
                  <input
                    type="text"
                    name="nama"
                    value={form.nama}
                    onChange={handleChange}
                    placeholder="Nama kamu"
                    className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded px-4 py-3 font-body focus:outline-none focus:border-netflix-red transition-colors duration-200 placeholder-gray-600"
                  />
                </div>
                <div>
                  <label className="font-body text-gray-400 text-xs uppercase tracking-widest block mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@kamu.com"
                    className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded px-4 py-3 font-body focus:outline-none focus:border-netflix-red transition-colors duration-200 placeholder-gray-600"
                  />
                </div>
                <div>
                  <label className="font-body text-gray-400 text-xs uppercase tracking-widest block mb-2">Pesan</label>
                  <textarea
                    name="pesan"
                    value={form.pesan}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tulis pesanmu di sini..."
                    className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded px-4 py-3 font-body focus:outline-none focus:border-netflix-red transition-colors duration-200 placeholder-gray-600 resize-none"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-netflix-red hover:bg-netflix-darkred text-white font-body font-semibold text-sm py-3 rounded tracking-wide transition-colors duration-200"
                >
                  Kirim Pesan
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
