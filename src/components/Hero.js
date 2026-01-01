'use client'

export default function Hero() {
  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-16">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
        Hi, Gua <span className="bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent">[Nama Kamu]</span>
      </h1>
      <p className="text-xl md:text-2xl mb-8 text-gray-300 animate-fade-in-up-delay">
        Welcome to my life & work
      </p>
      <button 
        onClick={scrollToPortfolio}
        className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 hover:shadow-2xl animate-fade-in-up-delay-2"
      >
        Lihat Portfolio
      </button>
    </section>
  )
}