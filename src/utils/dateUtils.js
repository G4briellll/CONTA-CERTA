// Retorna a data de hoje "zerada" (sem horas) para comparações justas
function hojeSemHoras() {
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  return hoje
}

// Converte uma data ISO (yyyy-mm-dd) em objeto Date sem problemas de fuso horário
export function paraData(dataISO) {
  const [ano, mes, dia] = dataISO.split('-').map(Number)
  return new Date(ano, mes - 1, dia)
}

// Quantos dias faltam até o vencimento (negativo = já passou)
export function diasAteVencimento(dataISO) {
  const hoje = hojeSemHoras()
  const vencimento = paraData(dataISO)
  const diffMs = vencimento.getTime() - hoje.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

// Calcula a "situação" de uma conta com base no status e na data de vencimento.
// Retorna: 'pago' | 'atrasada' | 'vence_hoje' | 'vence_em_breve' | 'pendente'
export function situacaoDaConta(conta) {
  if (conta.status === 'pago') return 'pago'

  const dias = diasAteVencimento(conta.vencimento)

  if (dias < 0) return 'atrasada'
  if (dias === 0) return 'vence_hoje'
  if (dias <= 3) return 'vence_em_breve'
  return 'pendente'
}
