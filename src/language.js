import { createContext, useContext } from 'react'

export const Language = createContext(null)
export function useLanguage() {
  const { ar, setAr } = useContext(Language)
  return { ar, setAr, t: (en, arabic) => (ar ? arabic : en), index: ar ? 0 : 1 }
}
