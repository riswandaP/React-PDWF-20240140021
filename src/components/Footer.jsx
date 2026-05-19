function Footer() {
  return (
    <footer className="bg-netflix-dark border-t border-gray-800 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-sans text-netflix-red text-xl tracking-widest">PORTOFOLIO RISWANDA</span>
        <p className="font-body text-gray-600 text-sm text-center">
          © 2024 Riswanda Putra · Teknologi Informasi · UMY
        </p>
        <p className="font-body text-gray-700 text-xs">
          Built with React + Vite + Tailwind CSS
        </p>
      </div>
    </footer>
  )
}

export default Footer
