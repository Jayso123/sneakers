export const dotProduct = (vecA, vecB) => {
  let product = 0;
  for (let i = 0; i < vecA.length; i++) {
    product += vecA[i] * vecB[i];
  }
  return product;
};

export const magnitude = (vec) => {
  let sum = 0;
  for (let i = 0; i < vec.length; i++) {
    sum += vec[i] * vec[i];
  }
  return Math.sqrt(sum);
};

export const cosineSimilarity = (vecA, vecB) => {
  if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
  const magA = magnitude(vecA);
  const magB = magnitude(vecB);
  if (magA === 0 || magB === 0) return 0;
  return dotProduct(vecA, vecB) / (magA * magB);
};

// Generates a one-hot encoded vector for a basic attribute
export const oneHotEncode = (index, size) => {
  const vec = new Array(size).fill(0);
  if (index >= 0 && index < size) {
    vec[index] = 1;
  }
  return vec;
};

export const buildSneakerVector = (sneaker, allBrands, allCategories) => {
  // Brand index
  const brandIdx = allBrands.indexOf(sneaker.brand);
  const brandVec = oneHotEncode(brandIdx, allBrands.length);

  // Category index
  const catIdx = allCategories.indexOf(sneaker.category);
  const catVec = oneHotEncode(catIdx, allCategories.length);

  // Price bucket (0-100, 100-200, 200+)
  let priceVec = [0, 0, 0];
  const price = sneaker.price.current || sneaker.price.retail;
  if (price <= 100) priceVec[0] = 1;
  else if (price <= 200) priceVec[1] = 1;
  else priceVec[2] = 1;

  // Rating bucket
  let ratingVec = [0, 0, 0]; // <3, 3-4, 4+
  const rating = sneaker.rating.average;
  if (rating < 3) ratingVec[0] = 1;
  else if (rating < 4) ratingVec[1] = 1;
  else ratingVec[2] = 1;

  // Combine
  return [...brandVec, ...catVec, ...priceVec, ...ratingVec];
};
