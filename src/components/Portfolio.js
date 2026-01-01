export default function Portfolio() {
  const projects = [
    {
      title: "🚀 Project 1",
      description: "Deskripsi project atau achievement yang pernah kamu kerjain. Bisa tentang coding, design, atau apapun yang kamu banggain."
    },
    {
      title: "💼 Project 2",
      description: "Project kedua yang menunjukkan skill dan passion kamu. Ceritain impact atau hasil yang kamu capai."
    },
    {
      title: "🎨 Project 3",
      description: "Karya lain yang nunjukin kreativitas atau kemampuan kamu. Bisa jadi hobby project atau professional work."
    }
  ]

  return (
    <section id="portfolio" className="min-h-screen py-20 px-4 bg-[#0a1128]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Portfolio
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-[#1e2749] to-[#2d3561] p-8 rounded-2xl hover:scale-105 transition-transform duration-300 hover:shadow-2xl hover:shadow-blue-500/50 cursor-pointer"
            >
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-300 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}