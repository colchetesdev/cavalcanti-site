export const TELEFONE = '(15) 99160-4132'
export const INSTAGRAM = { nome: '@cavalcanti.servicos', url: 'https://www.instagram.com/cavalcanti.servicos/' }
export const REGIAO = 'Boituva e região'
export const SAUDACAO = 'Olá, vim pelo seu site e gostaria de solicitar um orçamento!'

export const linkWhatsApp = (mensagem = SAUDACAO) =>
  `https://wa.me/5515991604132?text=${encodeURIComponent(mensagem)}`

export const montarMensagem = ({ servicos, referencia, nome, cidade, detalhes }) =>
  [
    SAUDACAO,
    servicos.length > 0 && `Serviço: ${servicos.join(', ')}`,
    referencia && `Gostei desta obra do site: ${referencia}`,
    nome.trim() && `Nome: ${nome.trim()}`,
    cidade.trim() && `Local: ${cidade.trim()}`,
    detalhes.trim() && `Detalhes: ${detalhes.trim()}`,
  ].filter(Boolean).join('\n')
