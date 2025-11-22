'use client'
import React from 'react'
import { useParams } from 'next/navigation'
import { formatCurrency } from '../../../lib/format'
import Link from 'next/link'
import { Button } from '../../../components/ui/button'

export default function OrderPage() {
  const params = useParams()
  const id = params?.id as string
  const [order, setOrder] = React.useState<any>(null)
  const [status, setStatus] = React.useState<'recebido' | 'em_preparo' | 'pronto'>('recebido')

  React.useEffect(() => {
    const raw = window.localStorage.getItem('site-lanche-orders')
    const arr = raw ? JSON.parse(raw) : []
    const found = arr.find((o: any) => o.id === id)
    setOrder(found)
  }, [id])

  React.useEffect(() => {
    const t1 = setTimeout(() => setStatus('em_preparo'), 2000)
    const t2 = setTimeout(() => setStatus('pronto'), 8000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (!order) return <div>Pedido não encontrado.</div>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Pedido {order.id}</h1>
      <div className="rounded-lg border p-4">
        <div className="font-semibold">Status</div>
        <div className="mt-2">{status === 'recebido' && 'Recebido'}</div>
        <div className="mt-2">{status === 'em_preparo' && 'Em preparo'}</div>
        <div className="mt-2">{status === 'pronto' && 'Pronto para retirada/entrega'}</div>
      </div>
      <div className="rounded-lg border">
        <div className="p-4 border-b font-semibold">Itens</div>
        <ul className="p-4 space-y-3">
          {order.items.map((i: any) => (
            <li key={i.product.id} className="flex justify-between">
              <span>{i.product.name} × {i.quantity}</span>
              <span>{formatCurrency(i.product.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
      </div>
      {status === 'pronto' && (
        <div className="pt-2">
          <Button asChild className="w-full">
            <Link href="/">Voltar para comprar mais</Link>
          </Button>
        </div>
      )}
    </div>
  )
}

