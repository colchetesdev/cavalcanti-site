import { useEffect, useState } from 'react'
import Marca from './Marca.jsx'
import './Header.css'

export default function Header() {
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header id="topo" className={rolou ? 'fixo' : undefined}>
      <div className="w">
        <Marca />
        <nav aria-label="Seções">
          <a href="#servicos">Serviços</a>
          <a href="#obras">Obras</a>
          <a href="#sobre">Sobre</a>
        </nav>
        <a className="b lav" href="#orcamento">Orçamento</a>
      </div>
    </header>
  )
}
