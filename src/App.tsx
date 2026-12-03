import { Cv } from './sections/Cv'
import { Education } from './sections/Education'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Stack } from './sections/Stack'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stack />
        <Projects />
        <Education />
        <Cv />
      </main>
      <Footer />
    </>
  )
}
