import { createContext, useContext } from 'react'

// Estado do "sistema" que os apps podem ler e mudar: tema, papel de parede e abrir outros apps.
export const Sistema = createContext({ tema: null, setTema: () => {}, fundo: null, setFundo: () => {}, abrir: () => {} })
export const useSistema = () => useContext(Sistema)
