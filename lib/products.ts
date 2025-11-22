export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: 'dog' | 'hamburguer' | 'combo' | 'bebida'
  image: string
}

const hamburguerNames = [
  'Cheeseburger Clássico',
  'Duplo Cheddar',
  'Bacon Supreme',
  'Frango Crocante',
  'Veggie Fresco',
  'Picanha Grill',
  'Cheddar & Bacon',
  'Triplo Queijo',
  'BBQ Burger',
  'Onion Crunch',
  'Egg Burger',
  'Salada Premium',
  'Americano',
  'Tex-Mex',
  'Pepper Jack',
  'Trufado',
  'Smash Clássico',
  'Smash Duplo',
  'Italiano',
  'Especial da Casa',
]

const dogNames = [
  'Dog Tradicional',
  'Dog Bacon',
  'Dog Cheddar',
  'Dog Paulista',
  'Dog Barbecue',
  'Dog Crocante',
  'Dog Duplo',
  'Dog Mexicano',
  'Dog Especial',
  'Dog Salada',
  'Dog Catupiry',
  'Dog Vinagrete',
  'Dog Frango',
  'Dog Picante',
  'Dog Mostarda',
  'Dog Gourmet',
  'Dog Smash',
  'Dog Premium',
  'Dog Tradicional Plus',
  'Dog Família',
]

const comboNames = [
  'Combo Cheeseburger',
  'Combo Bacon',
  'Combo Duplo Cheddar',
  'Combo Frango Crocante',
  'Combo Veggie',
  'Combo Picanha',
  'Combo BBQ',
  'Combo Onion',
  'Combo Egg',
  'Combo Salada',
  'Combo Americano',
  'Combo Tex-Mex',
  'Combo Pepper',
  'Combo Trufado',
  'Combo Smash',
  'Combo Smash Duplo',
  'Combo Italiano',
  'Combo Especial',
  'Combo Família',
  'Combo Kids',
]

const bebidaNames = [
  'Refrigerante Cola Lata',
  'Guaraná Lata',
  'Laranja Lata',
  'Limão Lata',
  'Uva Lata',
  'Água 500ml',
  'Água com Gás',
  'Suco Uva 300ml',
  'Suco Laranja 300ml',
  'Chá Gelado',
  'Soda Limonada',
  'Ginger Ale',
  'Tônica',
  'Maçã 300ml',
  'Manga 300ml',
  'Maracujá 300ml',
  'Coca 600ml',
  'Guaraná 600ml',
  'Limonada 500ml',
  'Energetico Lata',
]

function makeList(names: string[], category: Product['category'], basePrice: number, imageQuery: string): Product[] {
  return names.map((name, i) => {
    const idx = i + 1
    const id = `${category}-${idx}`
    const description =
      category === 'hamburguer'
        ? 'Pão, hambúrguer, queijo, alface, tomate, maionese.'
        : category === 'dog'
        ? 'Pão, salsicha, batata palha e molhos.'
        : category === 'combo'
        ? 'Lanche + batata frita + refrigerante.'
        : 'Bebida gelada para acompanhar seu lanche.'
    const price = Number((basePrice + (i % 5) * 1.9).toFixed(2))
    const localImages: Record<Product['category'], string> = {
      hamburguer: '/images/category/hamburguer.svg',
      dog: '/images/category/dog.svg',
      combo: '/images/category/combo.svg',
      bebida: '/images/category/bebida.svg',
    }
    const image = localImages[category]
    return { id, name, description, price, category, image }
  })
}

export const products: Product[] = [
  ...makeList(hamburguerNames, 'hamburguer', 18, 'burger,cheeseburger'),
  ...makeList(dogNames, 'dog', 12, 'hot-dog,sausage'),
  ...makeList(comboNames, 'combo', 30, 'burger,fries,drink'),
  ...makeList(bebidaNames, 'bebida', 5, 'soda,soft-drink'),
]
