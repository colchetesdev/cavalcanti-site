import { useEffect, useState } from 'react'

const CHAVE = 'cavalcanti-pedido'
const VAZIO = { servicos: [], referencia: '', nome: '', cidade: '', detalhes: '' }

const lerRascunho = () => {
  try { return { ...VAZIO, ...JSON.parse(sessionStorage.getItem(CHAVE)) } } catch { return VAZIO }
}

// Guarda o pedido e mantém o rascunho se a página recarregar na mesma aba
export function usePedido() {
  const [pedido, setPedido] = useState(lerRascunho)

  useEffect(() => {
    try { sessionStorage.setItem(CHAVE, JSON.stringify(pedido)) } catch { /* sem armazenamento, segue sem rascunho */ }
  }, [pedido])

  const mudar = (campo, valor) => setPedido((p) => ({ ...p, [campo]: valor }))

  const alternarServico = (id) => setPedido((p) => ({
    ...p,
    servicos: p.servicos.includes(id) ? p.servicos.filter((s) => s !== id) : [...p.servicos, id],
  }))

  const marcarServico = (id) => setPedido((p) => (
    p.servicos.includes(id) ? p : { ...p, servicos: [...p.servicos, id] }
  ))

  return { pedido, mudar, alternarServico, marcarServico }
}
