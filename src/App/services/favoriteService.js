
let favorites = [];

export async function getFavorites() {
  return favorites;
}

export async function addFavorite(product) {
  const alreadyExists = favorites.some(
    (item) => item.id === product.id
  );

  if (!alreadyExists) {
    favorites = [...favorites, product];
  }

  return favorites;
}

export async function removeFavorite(productId) {
  favorites = favorites.filter(
    (item) => item.id !== productId
  );

  return favorites;
}

export async function isFavorite(productId) {
  return favorites.some(
    (item) => item.id === productId
  );
}
