export const hamburguerPhotoImages = [
  '/images/hamburguers/hamburguer-1.jpg',
  '/images/hamburguers/hamburguer-2.jpg',
  '/images/hamburguers/hamburguer-3.jpg',
  '/images/hamburguers/hamburguer-4.jpg',
  '/images/hamburguers/hamburguer-5.jpg',
]

export const hamburguerFallbackImages = [
  '/images/hamburguers/pool-1.svg',
  '/images/hamburguers/pool-2.svg',
  '/images/hamburguers/pool-3.svg',
  '/images/hamburguers/pool-4.svg',
  '/images/hamburguers/pool-5.svg',
]

export function pickHamburguerImage(id: string) {
  const sum = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return {
    photo: hamburguerPhotoImages[sum % hamburguerPhotoImages.length],
    fallback: hamburguerFallbackImages[sum % hamburguerFallbackImages.length],
  }
}

export const dogPhotoImages = [
  '/images/dogs/dog-1.jpg',
  '/images/dogs/dog-2.jpg',
  '/images/dogs/dog-3.jpg',
  '/images/dogs/dog-4.jpg',
  '/images/dogs/dog-5.jpg',
]
export function pickDogImage(id: string) {
  const sum = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return {
    photo: dogPhotoImages[sum % dogPhotoImages.length],
    fallback: '/images/category/dog.svg',
  }
}

export const comboPhotoImages = [
  '/images/combos/combo-1.jpg',
  '/images/combos/combo-2.jpg',
  '/images/combos/combo-3.jpg',
  '/images/combos/combo-4.jpg',
  '/images/combos/combo-5.jpg',
]
export function pickComboImage(id: string) {
  const sum = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return {
    photo: comboPhotoImages[sum % comboPhotoImages.length],
    fallback: '/images/category/combo.svg',
  }
}

export const bebidaPhotoImages = [
  '/images/bebidas/bebida-1.jpg',
  '/images/bebidas/bebida-2.jpg',
  '/images/bebidas/bebida-3.jpg',
  '/images/bebidas/bebida-4.jpg',
  '/images/bebidas/bebida-5.jpg',
]
export function pickBebidaImage(id: string) {
  const sum = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return {
    photo: bebidaPhotoImages[sum % bebidaPhotoImages.length],
    fallback: '/images/category/bebida.svg',
  }
}