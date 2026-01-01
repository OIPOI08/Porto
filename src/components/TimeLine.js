// export default function Timeline() {
//   const journeys = [
//     {
//       year: "2024",
//       title: "🌏 Trip ke Bali",
//       description: "Pertama kali ke Bali, explore pantai-pantai keren dan ketemu banyak orang baru. Pengalaman yang unforgettable!"
//     },
//     {
//       year: "2023",
//       title: "🎓 Lulus Kuliah",
//       description: "Akhirnya selesai juga masa-masa kuliah. Banyak pengalaman dan pelajaran yang didapet selama masa ini."
//     },
//     {
//       year: "2022",
//       title: "💻 First Job",
//       description: "Mulai kerja pertama dan belajar banyak hal baru. Challenging tapi seru banget!"
//     },
//     {
//       year: "2021",
//       title: "🎸 Belajar Musik",
//       description: "Mulai serius belajar main gitar dan bikin musik. Sekarang jadi hobby favorit!"
//     }
//   ]

//   return (
//     <section id="journey" className="min-h-screen py-20 px-4 bg-gradient-to-b from-[#0a1128] to-[#1e2749]">
//       <div className="max-w-5xl mx-auto">
//         <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//           Life Journey
//         </h2>

//         <div className="relative">
//           {/* Timeline line */}
//           <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-yellow-500"></div>

//           {journeys.map((journey, index) => (
//             <div key={index} className="relative mb-12 flex flex-col md:flex-row items-start md:items-center">
//               {/* Dot */}
//               <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg z-10"></div>

//               {/* Content */}
//               <div className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:ml-auto md:pl-12'}`}>
//                 <div className="bg-gradient-to-br from-[#2d3561] to-[#1e2749] p-6 rounded-xl hover:scale-105 transition-transform duration-300 hover:shadow-2xl hover:shadow-blue-500/30">
//                   <div className="text-blue-400 font-bold mb-2">{journey.year}</div>
//                   <h3 className="text-xl font-bold mb-2">{journey.title}</h3>
//                   <p className="text-gray-300">{journey.description}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }