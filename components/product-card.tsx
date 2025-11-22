'use client'
import React from 'react'
import { Product } from '../lib/products'
import { formatCurrency } from '../lib/format'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card'
import { Button } from './ui/button'
import { useCart } from './cart-context'
import Image from 'next/image'
import { pickHamburguerImage, pickDogImage, pickComboImage, pickBebidaImage } from '../lib/images'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const picked =
    product.category === 'hamburguer' ? pickHamburguerImage(product.id) :
    product.category === 'dog' ? pickDogImage(product.id) :
    product.category === 'combo' ? pickComboImage(product.id) :
    product.category === 'bebida' ? pickBebidaImage(product.id) : null
  const [src, setSrc] = React.useState(picked ? picked.photo : product.image)
  return (
    <Card className="group w-full max-w-md mx-auto transition-all hover:shadow-lg hover:ring-1 hover:ring-primary/30 motion-safe:animate-fade-in-up">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg" tabIndex={0}>
        {picked ? (
          <img src={src} alt={product.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" onError={() => picked && setSrc(picked.fallback)} />
        ) : (
          <Image src={src} alt={product.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
        )}
        <div className="pointer-events-none absolute inset-0 flex items-end p-4">
          <div className="pointer-events-auto w-full rounded-md bg-black/60 backdrop-blur-sm text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
            <div className="px-3 py-2">
              <div className="text-xs uppercase tracking-wide">Ingredientes</div>
              <div className="mt-1 text-sm">{product.description}</div>
            </div>
          </div>
        </div>
      </div>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{product.name}</span>
          <span className="rounded-full bg-secondary px-2 py-1 text-xs">{product.category}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="invisible text-sm">{product.description}</p>
        <div className="mt-3 text-lg font-semibold">{formatCurrency(product.price)}</div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={() => add(product)}>Adicionar</Button>
      </CardFooter>
    </Card>
  )
}
