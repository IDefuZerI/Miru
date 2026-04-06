export function getShopifyProductId(globalId: string) {
  const segments = globalId.split('/')
  return segments.pop() ?? globalId
}

export function formatPrice(amount: string, currencyCode: string = 'UAH') {
  const numericAmount = parseFloat(amount)
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: currencyCode,
  }).format(numericAmount)
}
