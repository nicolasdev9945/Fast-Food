'use client'
import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'
import Image from 'next/image'

const images = [
  '/images/hamburguers/hamburguer-1.jpg',
  '/images/dogs/dog-1.jpg',
  '/images/hamburguers/hamburguer-2.jpg',
  '/images/dogs/dog-2.jpg',
  '/images/hamburguers/hamburguer-3.jpg',
  '/images/dogs/dog-3.jpg',
]

export function BannerCarousel() {
  const [index, setIndex] = React.useState(0)
  const [hover, setHover] = React.useState(false)
  React.useEffect(() => {
    const id = setInterval(() => {
      if (!hover) setIndex(i => (i + 1) % images.length)
    }, 4000)
    return () => clearInterval(id)
  }, [hover])

  function prev() {
    setIndex(i => (i - 1 + images.length) % images.length)
  }
  function next() {
    setIndex(i => (i + 1) % images.length)
  }

  return (
    <div className="relative overflow-hidden rounded-xl ring-1 ring-border" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="relative h-56 sm:h-72 lg:h-[24rem]">
        {images.map((src, i) => (
          <div key={src} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}>
            <Image src={src} alt="Banner" fill priority quality={85} className="object-cover" sizes="(min-width:1024px) 100vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/10 to-black/25" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center">
        <Button variant="ghost" className="pointer-events-auto" onClick={prev}><ChevronLeft className="h-5 w-5" /></Button>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center">
        <Button variant="ghost" className="pointer-events-auto" onClick={next}><ChevronRight className="h-5 w-5" /></Button>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button key={i} aria-label={`Slide ${i + 1}`} className={`h-2 w-2 rounded-full ${i === index ? 'bg-primary' : 'bg-white/70'}`} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  )
}