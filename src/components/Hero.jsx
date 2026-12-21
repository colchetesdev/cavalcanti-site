import { useEffect, useRef, useState } from 'react'
import { SERVICOS } from '../data/servicos.js'
import { imagem } from '../data/imagem.js'
import './Hero.css'

export default function Hero() {
  const [ativo, setAtivo] = useState(0)
  const [todas, setTodas] = useState(false) // as outras capas só carregam depois da primeira
  const abas = useRef(null)

  useEffect(() => {
    const liberar = () => setTodas(true)
    if (document.readyState === 'complete') { liberar(); return }
    window.addEventListener('load', liberar)
    return () => window.removeEventListener('load', liberar)
  }, [])

  const escolher = (i, botao) => {
    setAtivo(i)
    setTodas(true)
    abas.current.scrollTo({ left: botao.offsetLeft - 18 })
  }

  return (
    <section className="capa" id="inicio">
      <div className="palco">
        {SERVICOS.map((s, i) => (i === 0 || todas) && (
          <img key={s.id} className={i === ativo ? 'on' : undefined} src={imagem(s.capa)} alt={s.capaAlt} aria-hidden={i !== ativo} />
        ))}
      </div>
      <div className="w fala">
        <h1>Sua casa bem feita, do telhado ao deck</h1>
        <p>Reformas, construção, pintura e estruturas de madeira em Boituva e região.</p>
        <div className="acoes">
          <a className="b lav" href="#orcamento">Pedir orçamento</a>
          <a className="b vaz" href="#obras">Ver obras</a>
        </div>
      </div>
      <div className="w abas" id="abas" ref={abas} role="group" aria-label="Ver foto de cada serviço">
        {SERVICOS.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === ativo} onClick={(e) => escolher(i, e.currentTarget)}>{s.nome}</button>
        ))}
      </div>
    </section>
  )
}
