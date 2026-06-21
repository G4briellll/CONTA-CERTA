import { useState, useEffect } from 'react'

// Hook genérico: funciona como useState, mas guarda o valor no LocalStorage.
// Assim os dados continuam salvos mesmo se a página for fechada ou recarregada.
export function useLocalStorage(chave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const salvo = localStorage.getItem(chave)
      return salvo !== null ? JSON.parse(salvo) : valorInicial
    } catch (erro) {
      console.error(`Erro ao ler "${chave}" do LocalStorage:`, erro)
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor))
    } catch (erro) {
      console.error(`Erro ao salvar "${chave}" no LocalStorage:`, erro)
    }
  }, [chave, valor])

  return [valor, setValor]
}
