import { useRef, useState } from 'react'
import { GRUPOS, OBRAS } from '../data/obras.js'
import { imagem } from '../data/imagem.js'
import Icone from './Icone.jsx'
import Lightbox from './Lightbox.jsx'
import './Obras.css'

export default function Obras({ aoEscolher }) {
  const [grupo, setGrupo] = useState('Todas')
  const [aberta, setAberta] = useState(null) // índice da foto ampliada
  const trilho = useRef(null)

  const lista = grupo === 'Todas' ? OBRAS : OBRAS.filter((o) => o.grupo === grupo)

  const filtrar = (g) => {
    setGrupo(g)
    trilho.current.scrollLeft = 0
  }

  const andar = (sentido) => {
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    trilho.current.scrollBy({ left: sentido * trilho.current.clientWidth * 0.7, behavior: calmo ? 'auto' : 'smooth' })
  }

  const aoTeclar = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    andar(e.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <section className="obras sec" id="obras">
      <div className="w">
        <h2>Obras que levam nossa assinatura</h2>
        <div className="ctrl">
          <div className="filtros" id="filtros" role="group" aria-label="Filtrar obras">
            {GRUPOS.map((g) => (
              <button key={g} type="button" aria-pressed={g === grupo} onClick={() => filtrar(g)}>{g}</button>
            ))}
          </div>
          <div className="setas">
            <button type="button" className="ic" aria-label="Fotos anteriores" onClick={() => andar(-1)}><Icone nome="anterior" /></button>
            <button type="button" className="ic" aria-label="Próximas fotos" onClick={() => andar(1)}><Icone nome="proxima" /></button>
          </div>
        </div>
      </div>
      <div id="trilho" ref={trilho} tabIndex={0} role="group" aria-label="Fotos das obras" onKeyDown={aoTeclar}>
        {lista.map((o, i) => (
          <button key={o.foto} type="button" style={{ '--p': o.proporcao }} aria-label={`Ampliar: ${o.titulo}`} onClick={() => setAberta(i)}>
            <img loading="lazy" src={imagem(o.foto)} alt="" />
            <span>{o.titulo}</span>
          </button>
        ))}
      </div>
      {aberta !== null && (
        <Lightbox
          obra={lista[aberta]}
          aoMudar={(passo) => setAberta((i) => (i + passo + lista.length) % lista.length)}
          aoFechar={() => setAberta(null)}
          aoEscolher={(titulo) => { setAberta(null); aoEscolher(titulo) }}
        />
      )}
    </section>
  )
}
