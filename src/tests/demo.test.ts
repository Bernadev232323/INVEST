import { describe, expect, it } from 'vitest'
import { history, positions } from '../demo'

describe('dados de demonstração', () => {
  it('mantém os filtros do gráfico com pontos válidos', () => {
    expect(Object.values(history).every(series => series.length > 1 && series.every(Number.isFinite))).toBe(true)
  })
  it('distribui a carteira por inteiro', () => {
    expect(positions.reduce((sum, position) => sum + position.allocation, 0)).toBe(100)
  })
})
