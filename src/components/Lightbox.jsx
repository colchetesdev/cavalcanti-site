import { useEffect, useRef } from 'react'
import { imagem } from '../data/imagem.js'
import Icone from './Icone.jsx'
import './Lightbox.css'

export default function Lightbox({ obra, aoMudar, aoFechar, aoEscolher }) {
  const janela = useRef(null)

  useEffect(() => {
    const d = janela.current
    const origem = document.activeElement
    d.showModal()
    return () => {
      d.close()
      origem?.focus({ preventScroll: true }) // devolve o foco à foto clicada
    }
  }, [])

  const aoTeclar = (e) => {
    if (e.key === 'ArrowLeft') aoMudar(-1)
    if (e.key === 'ArrowRight') aoMudar(1)
  }

  return (
    <dialog ref={janela} aria-label="Foto da obra" onKeyDown={aoTeclar} onCancel={(e) => { e.preventDefault(); aoFechar() }}>
      <img src={imagem(obra.foto)} alt={obra.titulo} />
      <div className="barra">
        <p>{obra.titulo}</p>
        <button type="button" className="b lav" id="quero" onClick={() => aoEscolher(obra.titulo)}>Quero algo parecido</button>
        <button type="button" className="ic" aria-label="Foto anterior" onClick={() => aoMudar(-1)}><Icone nome="anterior" /></button>
        <button type="button" className="ic" aria-label="Próxima foto" onClick={() => aoMudar(1)}><Icone nome="proxima" /></button>
        <button type="button" className="b vaz" id="fechar" onClick={aoFechar}>Fechar</button>
      </div>
    </dialog>
  )
}
