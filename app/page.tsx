"use client"
import React from 'react'
import { products } from '../lib/products'
import { ProductCard } from '../components/product-card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs'
import { sauces } from '../lib/sauces'
import { Button } from '../components/ui/button'
import { Reveal } from '../components/reveal'
import { BannerCarousel } from '../components/banner-carousel'

export default function Page() {
  const dogs = products.filter(p => p.category === 'dog')
  const hamburguers = products.filter(p => p.category === 'hamburguer')
  const combos = products.filter(p => p.category === 'combo')
  const bebidas = products.filter(p => p.category === 'bebida')
  const pageSize = 12
  const [value, setValue] = React.useState('hamburguers')
  const [pageDogs, setPageDogs] = React.useState(1)
  const [pageHamb, setPageHamb] = React.useState(1)
  const [pageCombos, setPageCombos] = React.useState(1)
  const [pageBebidas, setPageBebidas] = React.useState(1)
  const totalDogs = Math.ceil(dogs.length / pageSize) || 1
  const totalHamb = Math.ceil(hamburguers.length / pageSize) || 1
  const totalCombos = Math.ceil(combos.length / pageSize) || 1
  const totalBebidas = Math.ceil(bebidas.length / pageSize) || 1
  React.useEffect(() => {
    if (value === 'dogs') setPageDogs(1)
    if (value === 'hamburguers') setPageHamb(1)
    if (value === 'combos') setPageCombos(1)
    if (value === 'bebidas') setPageBebidas(1)
  }, [value])

  return (
    <div className="space-y-6">
      <Reveal>
        <section className="rounded-xl bg-gradient-to-r from-primary/15 to-accent/10 px-6 py-8 text-center">
          <h1 className="text-3xl font-bold">Lanches e Combos</h1>
          <p className="mt-2 text-sm text-muted-foreground">Escolha seus favoritos e aproveite cupons de desconto.</p>
          <div className="mt-4 flex justify-center">
            <Button onClick={() => {
              setValue('hamburguers')
              const el = document.getElementById('menu')
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>Explorar Cardápio</Button>
          </div>
        </section>
      </Reveal>
      <BannerCarousel />
      <Tabs id="menu" value={value} onValueChange={setValue}>
        <TabsList>
          <TabsTrigger value="dogs">Dogs</TabsTrigger>
          <TabsTrigger value="hamburguers">Hambúrgueres</TabsTrigger>
          <TabsTrigger value="combos">Combos</TabsTrigger>
          <TabsTrigger value="bebidas">Bebidas</TabsTrigger>
          <TabsTrigger value="molhos">Molhos</TabsTrigger>
        </TabsList>
        <TabsContent value="dogs">
          <div className="grid justify-items-center gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dogs.slice((pageDogs - 1) * pageSize, pageDogs * pageSize).map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Button variant="outline" disabled={pageDogs <= 1} onClick={() => setPageDogs(p => Math.max(1, p - 1))}>Anterior</Button>
            <span className="text-sm">Página {pageDogs} de {totalDogs}</span>
            <Button variant="outline" disabled={pageDogs >= totalDogs} onClick={() => setPageDogs(p => Math.min(totalDogs, p + 1))}>Próxima</Button>
          </div>
        </TabsContent>
        <TabsContent value="hamburguers">
          <div className="grid justify-items-center gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hamburguers.slice((pageHamb - 1) * pageSize, pageHamb * pageSize).map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Button variant="outline" disabled={pageHamb <= 1} onClick={() => setPageHamb(p => Math.max(1, p - 1))}>Anterior</Button>
            <span className="text-sm">Página {pageHamb} de {totalHamb}</span>
            <Button variant="outline" disabled={pageHamb >= totalHamb} onClick={() => setPageHamb(p => Math.min(totalHamb, p + 1))}>Próxima</Button>
          </div>
        </TabsContent>
        <TabsContent value="combos">
          <div className="grid justify-items-center gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {combos.slice((pageCombos - 1) * pageSize, pageCombos * pageSize).map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Button variant="outline" disabled={pageCombos <= 1} onClick={() => setPageCombos(p => Math.max(1, p - 1))}>Anterior</Button>
            <span className="text-sm">Página {pageCombos} de {totalCombos}</span>
            <Button variant="outline" disabled={pageCombos >= totalCombos} onClick={() => setPageCombos(p => Math.min(totalCombos, p + 1))}>Próxima</Button>
          </div>
        </TabsContent>
        <TabsContent value="bebidas">
          <div className="grid justify-items-center gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bebidas.slice((pageBebidas - 1) * pageSize, pageBebidas * pageSize).map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Button variant="outline" disabled={pageBebidas <= 1} onClick={() => setPageBebidas(p => Math.max(1, p - 1))}>Anterior</Button>
            <span className="text-sm">Página {pageBebidas} de {totalBebidas}</span>
            <Button variant="outline" disabled={pageBebidas >= totalBebidas} onClick={() => setPageBebidas(p => Math.min(totalBebidas, p + 1))}>Próxima</Button>
          </div>
        </TabsContent>
        <TabsContent value="molhos">
          <div className="grid gap-4">
            {sauces.map((s, i) => (
              <Reveal key={s.name} delay={i * 50}>
                <div className="rounded-md border p-4">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-sm text-muted-foreground">{s.description}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
