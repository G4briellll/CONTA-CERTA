// Funções simples para trabalhar com mês no formato "yyyy-mm"

export function obterMesAtual() {
  const hoje = new Date()
  const ano = hoje.getFullYear()
  const mes = String(hoje.getMonth() + 1).padStart(2, '0')
  return `${ano}-${mes}`
}

export function formatarMesAno(mesISO) {
  if (!mesISO) return ''
  const [ano, mes] = mesISO.split('-').map(Number)
  const data = new Date(ano, mes - 1, 1)
  return data.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
}

export function contaPertenceAoMes(conta, mesISO) {
  if (!conta?.vencimento || !mesISO) return false
  return conta.vencimento.startsWith(mesISO)
}
