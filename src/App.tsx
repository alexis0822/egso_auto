import { Contact } from './components/Contact'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Offer } from './components/Offer'
import { Process } from './components/Process'
import { QuoteForm } from './components/QuoteForm'
import { Reviews } from './components/Reviews'
import { Services } from './components/Services'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#inicio">
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Offer />
        <Gallery />
        <Reviews />
        <Process />
        <QuoteForm />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <p>© {new Date().getFullYear()} E.G.S.O. Auto Wash & Detailing — demo privada</p>
          <p>La diferencia está en los detalles.</p>
        </div>
      </footer>
    </>
  )
}
