function About() {
  const stats = [
    { label: 'Semester', value: '4' },
    { label: 'Proyek Selesai', value: '6+' },
    { label: 'Mata Kuliah', value: '20+' },
    { label: 'Tahun Belajar', value: '2' },
  ]

  return (
    <section id="tentang" className="py-24 px-6 bg-netflix-dark">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="font-body text-netflix-red text-sm tracking-widest uppercase mb-2">— About Me</p>
          <h2 className="font-sans text-5xl text-white tracking-widest">TENTANG SAYA</h2>
          <div className="w-16 h-1 bg-netflix-red mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="font-body text-gray-300 text-base leading-relaxed mb-6">
              Halo! Saya <span className="text-white font-semibold">Riswanda Putra</span>, mahasiswa semester 4
              Program Studi Teknologi Informasi di Universitas Muhammadiyah Yogyakarta (UMY).
            </p>
            <p className="font-body text-gray-300 text-base leading-relaxed mb-6">
              Saya memiliki ketertarikan yang besar di bidang pengembangan perangkat lunak, khususnya
              <span className="text-netflix-red"> web development</span> dan{' '}
              <span className="text-netflix-red">pemrograman berbasis objek</span>. Saya terus belajar
              dan mengembangkan diri melalui proyek-proyek kuliah maupun mandiri.
            </p>
            <p className="font-body text-gray-300 text-base leading-relaxed">
              Saat tidak coding, saya senang mengeksplorasi teknologi baru dan mencoba membangun
              solusi kreatif untuk masalah sehari-hari.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-netflix-card border border-gray-800 rounded-lg p-6 text-center hover:border-netflix-red transition-colors duration-300"
              >
                <p className="font-sans text-5xl text-netflix-red tracking-widest mb-2">{stat.value}</p>
                <p className="font-body text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
