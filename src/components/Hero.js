'use client'

export default function Hero() {
  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById('portfolio')
    if (portfolioSection) {
      portfolioSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <section
      id="hero"
      className="
        min-h-screen
        flex flex-col
        justify-center
        items-center
        text-center
        px-4
        pt-24
        bg-gradient-to-b from-[#0a1128] via-[#0b1635] to-[#0a1128]
      "
    >
      {/* TITLE */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight animate-fade-in-up">
        Hi, Aku{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#40E0D0] to-[#20B2AA]">
          Atthoriqsyach Raharjo
        </span>
      </h1>

      {/* SUBTITLE */}
      <p className="text-lg md:text-xl lg:text-2xl mb-14 text-gray-300 max-w-2xl animate-fade-in-up-delay">
        Welcome to my life & work
      </p>

      {/* BUTTON */}
      <button
        onClick={scrollToPortfolio}
        className="
          px-14 py-6
          text-xl md:text-2xl
          font-semibold
          rounded-full
          bg-gradient-to-r from-[#20B2AA] to-[#40E0D0]
          text-[#001F3F]
          shadow-[0_20px_50px_rgba(64,224,208,0.35)]
          transition-all
          duration-300
          hover:scale-110
          hover:shadow-[0_30px_70px_rgba(64,224,208,0.55)]
          animate-fade-in-up-delay-2
        "
      >
        Lihat Portfolio
      </button>
    </section>
  )
}
