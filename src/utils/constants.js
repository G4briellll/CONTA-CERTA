// Categorias disponíveis para as contas/gastos
export const CATEGORIAS = [
  'Moradia',
  'Alimentação',
  'Transporte',
  'Saúde',
  'Educação',
  'Lazer',
  'Assinaturas',
  'Outros',
]

// Tipos de conta
export const TIPOS = [
  { value: 'fixo', label: 'Fixo' },
  { value: 'variavel', label: 'Variável' },
  { value: 'parcelado', label: 'Parcelado' },
]

// Status possíveis
export const STATUS = {
  PAGO: 'pago',
  PENDENTE: 'pendente',
}

// Chaves usadas no LocalStorage
export const STORAGE_KEYS = {
  RENDA: 'contacerta_renda',
  CONTAS: 'contacerta_contas',
}
