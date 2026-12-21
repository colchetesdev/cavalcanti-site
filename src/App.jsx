import { usePedido } from './hooks/usePedido.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Servicos from './components/Servicos.jsx'
import Madeira from './components/Madeira.jsx'
import Obras from './components/Obras.jsx'
import Sobre from './components/Sobre.jsx'
import Orcamento from './components/Orcamento.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // O pedido fica aqui porque Serviços e Obras também o preenchem
  const { pedido, mudar, alternarServico, marcarServico } = usePedido()

  const usarReferencia = (titulo) => {
    mudar('referencia', titulo)
    document.getElementById('orcamento').scrollIntoView()
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicos aoOrcar={marcarServico} />
        <Madeira />
        <Obras aoEscolher={usarReferencia} />
        <Sobre />
        <Orcamento pedido={pedido} mudar={mudar} alternarServico={alternarServico} />
      </main>
      <Footer />
    </>
  )
}
