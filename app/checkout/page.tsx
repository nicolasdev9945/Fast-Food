'use client'
import { useCart } from '../../components/cart-context'
import { formatCurrency } from '../../lib/format'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import React from 'react'
import { useRouter } from 'next/navigation'
import { luhnCheck, validExpiryMMYY } from '../../lib/format'
import { Reveal } from '../../components/reveal'

type PaymentMethod = 'pix' | 'cartao' | 'dinheiro'

export default function CheckoutPage() {
  const { items, clearCart } = useCart()
  const router = useRouter()
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const [method, setMethod] = React.useState<PaymentMethod>('pix')
  const [card, setCard] = React.useState({ number: '', name: '', expiry: '', cvv: '' })
  const [cash, setCash] = React.useState({ changeFor: '' })
  const [pixKey] = React.useState('site-lanche@exemplo.com')

  const [profile, setProfile] = React.useState<any>(() => {
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem('site-lanche-user')
      if (raw) return JSON.parse(raw)
    }
    return {}
  })
  const cardValid = card.number ? luhnCheck(card.number) : false
  const expiryValid = card.expiry ? validExpiryMMYY(card.expiry) : false
  const cvvValid = card.cvv ? /^\d{3,4}$/.test(card.cvv) : false
  const canConfirm = items.length > 0 && (method === 'cartao' ? (cardValid && expiryValid && cvvValid && !!card.name) : true)

  function confirm() {
    const orderId = `ORD-${Date.now()}`
    const order = {
      id: orderId,
      items,
      subtotal,
      total: subtotal,
      payment: { method, card, cash, pixKey },
      profile,
      status: 'recebido',
      createdAt: new Date().toISOString(),
    }
    const raw = window.localStorage.getItem('site-lanche-orders')
    const arr = raw ? JSON.parse(raw) : []
    arr.push(order)
    window.localStorage.setItem('site-lanche-orders', JSON.stringify(arr))
    clearCart()
    router.push(`/order/${orderId}`)
  }

  return (
    <div className="mx-auto max-w-screen-sm px-4 sm:px-6">
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Checkout</h1>
        <Reveal>
        <div className="rounded-lg border">
          <div className="p-4 border-b font-semibold">Resumo do Pedido</div>
          <ul className="p-4 space-y-3">
            {items.map(i => (
              <li key={i.product.id} className="flex justify-between">
                <span>{i.product.name} × {i.quantity}</span>
                <span>{formatCurrency(i.product.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>

        <Reveal>
        <div className="rounded-lg border">
          <div className="p-4 border-b font-semibold">Forma de Pagamento</div>
          <div className="p-4 space-y-4">
            <div className="flex gap-2">
              <Button variant={method === 'pix' ? 'default' : 'outline'} onClick={() => setMethod('pix')}>Pix</Button>
              <Button variant={method === 'cartao' ? 'default' : 'outline'} onClick={() => setMethod('cartao')}>Cartão</Button>
              <Button variant={method === 'dinheiro' ? 'default' : 'outline'} onClick={() => setMethod('dinheiro')}>Dinheiro</Button>
            </div>
            {method === 'pix' && (
              <div className="space-y-2">
                <div className="text-sm">Chave Pix</div>
                <div className="rounded-md border bg-secondary p-3">{pixKey}</div>
              </div>
            )}
            {method === 'cartao' && (
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="text-sm">Número do Cartão</label>
                  <Input value={card.number} onChange={e => setCard({ ...card, number: e.target.value })} />
                  {card.number && !cardValid && <div className="text-xs text-destructive mt-1">Número inválido.</div>}
                </div>
                <div>
                  <label className="text-sm">Nome impresso</label>
                  <Input value={card.name} onChange={e => setCard({ ...card, name: e.target.value })} />
                </div>
                <div>
                  <label className="text-sm">Validade (MM/AA)</label>
                  <Input value={card.expiry} onChange={e => setCard({ ...card, expiry: e.target.value })} />
                  {card.expiry && !expiryValid && <div className="text-xs text-destructive mt-1">Validade inválida.</div>}
                </div>
                <div>
                  <label className="text-sm">CVV</label>
                  <Input value={card.cvv} onChange={e => setCard({ ...card, cvv: e.target.value })} />
                  {card.cvv && !cvvValid && <div className="text-xs text-destructive mt-1">CVV inválido.</div>}
                </div>
              </div>
            )}
            {method === 'dinheiro' && (
              <div>
                <label className="text-sm">Troco para</label>
                <Input value={cash.changeFor} onChange={e => setCash({ changeFor: e.target.value })} />
              </div>
            )}
          </div>
        </div>
        </Reveal>

        <Reveal>
        <div className="rounded-lg border">
          <div className="p-4 border-b font-semibold">Endereço</div>
          <div className="p-4 text-sm text-muted-foreground">
            <div>{profile?.name}</div>
            <div>{profile?.phone}</div>
            <div>{profile?.email}</div>
            <div>{profile?.address?.street}, {profile?.address?.number} {profile?.address?.complement}</div>
            <div>{profile?.address?.neighborhood} - {profile?.address?.city}/{profile?.address?.state} - {profile?.address?.zip}</div>
            <div className="mt-2">Edite em Perfil caso queira atualizar.</div>
          </div>
        </div>
        </Reveal>
      </div>
      <aside className="space-y-6">
        <Reveal>
        <div className="rounded-lg border p-4">
          <h2 className="mb-4 text-lg font-semibold">Total</h2>
          <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="mt-2 border-t pt-2 flex justify-between font-bold"><span>Total</span><span>{formatCurrency(subtotal)}</span></div>
        </div>
        </Reveal>
        <Button className="w-full" onClick={confirm} disabled={!canConfirm}>Confirmar pedido</Button>
      </aside>
      </div>
    </div>
  )
}
