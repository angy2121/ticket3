function calculateFinalPrice(purchaseAmount, hasCoupon) {
  let finalPrice = purchaseAmount;

  if (purchaseAmount > 100) {
    finalPrice = purchaseAmount * 0.8;
  } else if (purchaseAmount > 50 && purchaseAmount <= 100) {
    finalPrice = purchaseAmount * 0.9;
  }

  if (hasCoupon) {
    finalPrice = finalPrice * 0.95;
  }

  return finalPrice;
}