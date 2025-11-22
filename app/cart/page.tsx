'use client'
import React from 'react'
import { useCart } from '../../components/cart-context'
import { formatCurrency } from '../../lib/format'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { useRouter } from 'next/navigation'
import { Reveal } from '../../components/reveal'

function discountPercent(code?: string) {
  if (!code) return 0
  const c = code.trim().toUpperCase()
  if (c === 'CUPOM10' || c === 'PROMO10') return 0.1
  if (c === 'CUPOM15' || c === 'PROMO15') return 0.15
  return 0
}

export default function CartPage() {
  const { items, coupon, increment, decrement, remove, setCoupon, clearCoupon } = useCart()
  const [code, setCode] = React.useState(coupon ?? '')
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const discount = subtotal * discountPercent(coupon)
  const total = Math.max(0, subtotal - discount)
  const router = useRouter()
  const [openClear, setOpenClear] = React.useState(false)

  return (
    <div className="mx-auto max-w-screen-lg px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Seu Carrinho</h1>
        {items.length === 0 ? (
          <p className="text-muted-foreground">Seu carrinho está vazio.</p>
        ) : (
          <ul className="space-y-4">
            {items.map((i, idx) => (
              <Reveal key={i.product.id} delay={idx * 60}>
                <li className="flex items-center justify-between rounded-md border p-4 transition-colors hover:bg-secondary/50">
                  <div>
                    <div className="font-semibold">{i.product.name}</div>
                    <div className="text-sm text-muted-foreground">{formatCurrency(i.product.price)} cada</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => decrement(i.product.id)}>-</Button>
                    <span className="w-8 text-center">{i.quantity}</span>
                    <Button variant="outline" onClick={() => increment(i.product.id)}>+</Button>
                    <Button variant="ghost" onClick={() => remove(i.product.id)}>Remover</Button>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
      <aside className="space-y-6">
        <div className="rounded-lg border p-4">
          <h2 className="mb-4 text-lg font-semibold">Resumo</h2>
          <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="flex justify-between"><span>Desconto</span><span>- {formatCurrency(discount)}</span></div>
          <div className="mt-2 border-t pt-2 flex justify-between font-bold"><span>Total</span><span>{formatCurrency(total)}</span></div>
        </div>
        <div className="space-y-2">
          <label className="text-sm">Inserir cupom de desconto</label>
          <div className="flex gap-2">
            <Input placeholder="Ex.: CUPOM10" value={code} onChange={e => setCode(e.target.value)} />
            <Button onClick={() => setCoupon(code)}>Aplicar</Button>
            <Button variant="ghost" onClick={() => setOpenClear(true)}>Limpar</Button>
          </div>
          <p className="text-xs text-muted-foreground">Use CUPOM10 ou CUPOM15.</p>
        </div>
        {openClear && (
          <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/40" onClick={() => setOpenClear(false)} />
            <div className="absolute left-1/2 top-1/2 w-[90vw] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-background p-6 shadow-lg">
              <div className="text-lg font-semibold">Confirmar limpeza</div>
              <div className="mt-2 text-sm text-muted-foreground">Deseja limpar o cupom de desconto?</div>
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setOpenClear(false)}>Cancelar</Button>
                <Button onClick={() => { clearCoupon(); setCode(''); setOpenClear(false) }}>Confirmar</Button>
              </div>
            </div>
          </div>
        )}
        <Button className="w-full" onClick={() => router.push('/checkout')}>Finalizar pedido</Button>
      </aside>
      </div>
    </div>
  )
}
