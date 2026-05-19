import { useState } from 'react'

function Projects() {
  const [activeFilter, setActiveFilter] = useState('Semua')

  const filters = ['Semua', 'Web', 'Mobile', 'Lainnya']

  const projects = [
    {
      title: 'Sistem Informasi Perpustakaan',
      description: 'Aplikasi manajemen perpustakaan berbasis web dengan fitur peminjaman, pengembalian, dan laporan buku menggunakan PHP dan MySQL.',
      tech: ['PHP', 'MySQL', 'Bootstrap', 'HTML/CSS'],
      category: 'Web',
      status: 'Selesai',
    },
    {
      title: 'Todo App React',
      description: 'Aplikasi manajemen tugas harian menggunakan React.js dengan fitur tambah, edit, hapus, dan filter tugas berdasarkan status.',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
      category: 'Web',
      status: 'Selesai',
    },
    {
      title: 'Aplikasi Kasir Sederhana',
      description: 'Program kasir berbasis Java dengan konsep OOP untuk mengelola transaksi, stok barang, dan laporan penjualan.',
      tech: ['Java', 'OOP', 'NetBeans'],
      category: 'Lainnya',
      status: 'Selesai',
    },
    {
      title: 'Website UMKM Lokal',
      description: 'Landing page untuk usaha mikro lokal dengan tampilan modern, responsive, dan informasi produk yang lengkap.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      category: 'Web',
      status: 'Selesai',
    },
    {
      title: 'Data Mahasiswa Python',
      description: 'Aplikasi CLI untuk mengelola data mahasiswa menggunakan Python dengan fitur CRUD dan penyimpanan file CSV.',
      tech: ['Python', 'CSV', 'OOP'],
      category: 'Lainnya',
      status: 'Selesai',
    },
    {
      title: 'Portofolio Pribadi',
      description: 'Website portofolio ini — dibangun dengan React + Vite + Tailwind CSS dengan desain terinspirasi Netflix.',
      tech: ['React.js', 'Vite', 'Tailwind CSS'],
      category: 'Web',
      status: 'Selesai',
    },
  ]

  const filtered = activeFilter === 'Semua'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="proyek" className="py-24 px-6 bg-netflix-dark">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <p className="font-body text-netflix-red text-sm tracking-widest uppercase mb-2">— My Work</p>
          <h2 className="font-sans text-5xl text-white tracking-widest">PROYEK</h2>
          <div className="w-16 h-1 bg-netflix-red mt-4"></div>
        </div>

        {/* Filter */}
        <div className="flex gap-3 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`font-body text-sm px-5 py-2 rounded border transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-netflix-red border-netflix-red text-white'
                  : 'border-gray-700 text-gray-400 hover:border-netflix-red hover:text-netflix-red'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="bg-netflix-card border border-gray-800 rounded-lg p-6 hover:border-netflix-red transition-all duration-300 group flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <span className="font-body text-xs text-netflix-red border border-netflix-red border-opacity-50 px-2 py-1 rounded">
                  {project.category}
                </span>
                <span className="font-body text-xs text-green-400 border border-green-400 border-opacity-50 px-2 py-1 rounded">
                  {project.status}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-body text-white font-semibold text-base mb-3 group-hover:text-netflix-red transition-colors duration-200">
                {project.title}
              </h3>

              {/* Description */}
              <p className="font-body text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="font-body text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
