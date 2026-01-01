import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Portfolio from '@/components/Portfolio'
import Timeline from '@/components/TimeLine'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Portfolio />
      {/* <Timeline /> */}
    </main>
  )
}