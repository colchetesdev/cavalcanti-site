import { SERVICOS } from '../data/servicos.js'
import { imagem } from '../data/imagem.js'
import './Servicos.css'

export default function Servicos({ aoOrcar }) {
  return (
    <section className="sec" id="servicos">
      <div className="w">
        <div className="cab">
          <h2>Uma equipe só, da estrutura ao acabamento</h2>
          <p>Escolha um serviço e o pedido de orçamento já começa com ele marcado.</p>
        </div>
        <div className="linhas">
          {SERVICOS.map((s) => (
            <article key={s.id}>
              <div className="fo"><img loading="lazy" src={imagem(s.foto)} alt={s.alt} style={{ objectPosition: s.foco }} /></div>
              <h3>{s.nome}</h3>
              <p>{s.texto}</p>
              <a className="b vaz" href="#orcamento" onClick={() => aoOrcar(s.id)}>{s.botao}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
