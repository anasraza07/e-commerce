export const getPrices = (productPrice, discountPercent) => {
  const savedPrice = (productPrice * (discountPercent / 100));
  const fullPrice = (productPrice + Number(savedPrice));

  return { savedPrice, fullPrice }
}