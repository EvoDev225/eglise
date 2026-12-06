import Agenda from './components/Agenda.jsx'
import { Cure, Sacrements } from './components/Cure.jsx'
import Dons from './components/Dons.jsx'
import { Fin, Flottants, Footer, Infos } from './components/Fin.jsx'
import Hero from './components/Hero.jsx'
import Horaires from './components/Horaires.jsx'
import Nav from './components/Nav.jsx'
import Vie from './components/Vie.jsx'

export default function App() {
  return (
    <>
      <a href="#horaires" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-argile focus:px-4 focus:py-2 focus:font-bold focus:text-lin">
        Aller au contenu
      </a>
      <Nav />
      <main>
        <Hero />
        <Horaires />
        <Vie />
        <Agenda />
        <Dons />
        <Cure />
        <Sacrements />
        <Infos />
        <Fin />
      </main>
      <Footer />
      <Flottants />
    </>
  )
}
