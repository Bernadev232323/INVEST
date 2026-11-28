export const positions = [
  { name: 'S&P 500 UCITS ETF', symbol: 'SXR8', type: 'ETF', color: '#e8d59a', icon: 'S', value: 18342.50, change: 8.42, allocation: 38 },
  { name: 'Bitcoin', symbol: 'BTC', type: 'Cripto', color: '#f4b762', icon: '₿', value: 12180.75, change: 12.68, allocation: 25 },
  { name: 'Microsoft', symbol: 'MSFT', type: 'Ação', color: '#89b9f2', icon: 'M', value: 8640.20, change: 5.13, allocation: 18 },
  { name: 'Obrigações Europa', symbol: 'EUNA', type: 'Obrigações', color: '#c1a5ee', icon: 'E', value: 5621.40, change: -1.24, allocation: 12 },
  { name: 'Liquidez', symbol: 'EUR', type: 'Liquidez', color: '#84d7bf', icon: '€', value: 3462.50, change: 0, allocation: 7 }
]

export const history: Record<string, number[]> = {
  '1D': [49, 48, 50, 49, 51, 50, 52, 51, 52, 54, 53, 55, 54, 56, 57, 56, 58, 57, 59, 60],
  '1S': [38, 40, 39, 42, 41, 43, 42, 45, 44, 47, 46, 49, 48, 52, 50, 53, 55, 54, 58, 60],
  '1M': [34, 33, 36, 38, 37, 40, 39, 43, 42, 44, 43, 46, 45, 49, 48, 52, 51, 55, 57, 60],
  '3M': [27, 29, 28, 33, 31, 35, 37, 35, 40, 39, 43, 42, 46, 44, 49, 51, 50, 55, 57, 60],
  '6M': [22, 25, 24, 29, 28, 32, 31, 37, 35, 39, 42, 40, 45, 44, 49, 48, 53, 55, 57, 60],
  'YTD': [20, 22, 21, 26, 25, 30, 29, 34, 33, 38, 37, 42, 41, 46, 45, 51, 50, 55, 57, 60],
  '1A': [16, 18, 21, 20, 25, 27, 26, 31, 34, 33, 39, 38, 42, 45, 44, 49, 52, 54, 57, 60],
  'Tudo': [9, 12, 11, 16, 19, 18, 24, 22, 28, 31, 29, 35, 38, 36, 43, 46, 45, 52, 56, 60]
}

export const eur = (value: number) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value)
