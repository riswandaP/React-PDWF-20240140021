function Hero() {
  return (
    <section
      id="beranda"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #141414 0%, #1a0000 50%, #141414 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-netflix-red rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-netflix-red rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <span className="inline-block font-body text-netflix-red text-sm tracking-widest uppercase border border-netflix-red border-opacity-50 px-4 py-1.5 rounded-full mb-8">
          Mahasiswa Teknologi Informasi — UMY
        </span>

        {/* Avatar Initials */}
        <div className="w-24 h-24 rounded-full bg-netflix-red mx-auto mb-8 flex items-center justify-center text-white font-sans text-4xl tracking-widest shadow-lg shadow-netflix-red shadow-opacity-30">
          RP
        </div>

        {/* Name */}
        <h1 className="font-sans text-6xl md:text-8xl text-white tracking-widest mb-4">
          RISWANDA PUTRA
        </h1>

        {/* Subtitle */}
        <p className="font-body text-gray-400 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
          Mahasiswa semester 4 yang passionate di bidang{' '}
          <span className="text-netflix-red font-semibold">web development</span>,{' '}
          <span className="text-netflix-red font-semibold">pemrograman</span>, dan{' '}
          <span className="text-netflix-red font-semibold">teknologi informasi</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.getElementById('proyek')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-body bg-netflix-red hover:bg-netflix-darkred text-white px-8 py-3 rounded text-sm font-semibold tracking-wide transition-colors duration-200"
          >
            Lihat Proyek
          </button>
          <button
            onClick={() => document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-body border border-gray-500 hover:border-netflix-red text-white hover:text-netflix-red px-8 py-3 rounded text-sm font-semibold tracking-wide transition-all duration-200"
          >
            Hubungi Saya
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-body text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gray-600 to-transparent"></div>
      </div>
    </section>
  )
}

export default Hero
