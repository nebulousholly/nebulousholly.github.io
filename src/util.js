const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export const mesAno = (iso) => {
  const [a, m] = iso.split('-').map(Number)
  return `${MESES[m - 1]} ${a}`
}

export const duracao = (inicio, fim) => {
  const [a1, m1] = inicio.split('-').map(Number)
  const agora = new Date()
  const [a2, m2] = fim ? fim.split('-').map(Number) : [agora.getFullYear(), agora.getMonth() + 1]
  const meses = (a2 - a1) * 12 + (m2 - m1) + (fim ? 0 : 1)
  if (meses < 12) return `${meses} ${meses === 1 ? 'mês' : 'meses'}`
  const anos = Math.floor(meses / 12), resto = meses % 12
  return `${anos} ${anos === 1 ? 'ano' : 'anos'}${resto ? ` e ${resto} ${resto === 1 ? 'mês' : 'meses'}` : ''}`
}
