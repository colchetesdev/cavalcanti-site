import { SERVICOS } from '../data/servicos.js'
import { TELEFONE, linkWhatsApp, montarMensagem } from '../data/contato.js'
import Icone from './Icone.jsx'
import './Orcamento.css'

export default function Orcamento({ pedido, mudar, alternarServico }) {
  const mensagem = montarMensagem(pedido)
  const campo = (nome) => ({ id: nome, className: 't', value: pedido[nome], onChange: (e) => mudar(nome, e.target.value) })

  return (
    <section className="orc sec" id="orcamento">
      <div className="w">
        <div className="lado">
          <h2>Conte o que você quer fazer</h2>
          <p>Preencha o que souber. A mensagem abre pronta no seu WhatsApp e só vai quando você enviar.</p>
          <div className="conv">
            <small>Sua mensagem para {TELEFONE}</small>
            <div id="balao">{mensagem}</div>
          </div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); document.getElementById('enviar').click() }}>
          <fieldset className="todo">
            <legend>Serviços</legend>
            <div className="ops">
              {SERVICOS.map((s) => (
                <label key={s.id}>
                  <input type="checkbox" checked={pedido.servicos.includes(s.id)} onChange={() => alternarServico(s.id)} />
                  <span>{s.opcao}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {pedido.referencia && (
            <div className="todo">
              <label className="c" htmlFor="referencia">Obra de referência</label>
              <div className="refl">
                <input className="t" id="referencia" value={pedido.referencia} readOnly />
                <button className="b vaz" type="button" onClick={() => mudar('referencia', '')}>Remover</button>
              </div>
            </div>
          )}
          <div><label className="c" htmlFor="nome">Seu nome</label><input {...campo('nome')} autoComplete="given-name" /></div>
          <div><label className="c" htmlFor="cidade">Cidade ou bairro</label><input {...campo('cidade')} placeholder="Ex.: Boituva, Centro" /></div>
          <div className="todo"><label className="c" htmlFor="detalhes">Detalhes</label><textarea {...campo('detalhes')} placeholder="Ex.: deck de 4 x 3 m ao lado da piscina" /></div>
          <p className="todo dica">Tem foto do lugar? Anexe na conversa quando o WhatsApp abrir. Ajuda bastante no orçamento.</p>
          <a className="b esc todo" id="enviar" href={linkWhatsApp(mensagem)} target="_blank" rel="noopener"><Icone nome="zap" />Abrir no WhatsApp</a>
        </form>
      </div>
    </section>
  )
}
