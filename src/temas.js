// Cada tema muda a cor de destaque e as cores do papel de parede.
// fundo = tom mais escuro do papel de parede; meio = tom das ondas; luz = cor das faixas claras.
export const TEMAS = [
  { id: 'ambar', nome: 'Âmbar', acento: '#D9962B', fundo: [24, 15, 7], meio: [104, 66, 22], luz: [236, 231, 222] },
  { id: 'grafite', nome: 'Grafite', acento: '#8A9099', fundo: [18, 19, 22], meio: [72, 76, 84], luz: [232, 234, 238] },
  { id: 'mar', nome: 'Mar', acento: '#2F6FB5', fundo: [7, 17, 32], meio: [24, 64, 112], luz: [224, 236, 246] },
  { id: 'ametista', nome: 'Ametista', acento: '#7B55D6', fundo: [17, 10, 32], meio: [72, 44, 132], luz: [236, 230, 250] },
  { id: 'brasa', nome: 'Brasa', acento: '#C94A31', fundo: [28, 9, 6], meio: [118, 38, 22], luz: [246, 228, 222] },
  { id: 'noite', nome: 'Noite', acento: '#3A3B40', fundo: [9, 9, 11], meio: [40, 41, 46], luz: [210, 212, 218] },
]

export const temaPorId = Object.fromEntries(TEMAS.map((t) => [t.id, t]))
