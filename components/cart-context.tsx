'use client'
import React from 'react'
import { Product } from '../lib/products'

export type CartItem = {
  product: Product
  quantity: number
}

type CartState = {
  items: CartItem[]
  coupon?: string
}

type CartContextType = {
  items: CartItem[]
  coupon?: string
  add: (product: Product) => void
  remove: (id: string) => void
  increment: (id: string) => void
  decrement: (id: string) => void
  setCoupon: (code: string) => void
  clearCoupon: () => void
  clearCart: () => void
}

function reducer(state: CartState, action: any): CartState {
  if (action.type === 'add') {
    const existing = state.items.find(i => i.product.id === action.product.id)
    const items = existing
      ? state.items.map(i => i.product.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...state.items, { product: action.product, quantity: 1 }]
    return { ...state, items }
  }
  if (action.type === 'remove') {
    return { ...state, items: state.items.filter(i => i.product.id !== action.id) }
  }
  if (action.type === 'increment') {
    return { ...state, items: state.items.map(i => i.product.id === action.id ? { ...i, quantity: i.quantity + 1 } : i) }
  }
  if (action.type === 'decrement') {
    return { ...state, items: state.items.map(i => i.product.id === action.id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i) }
  }
  if (action.type === 'setCoupon') {
    return { ...state, coupon: action.code }
  }
  if (action.type === 'clearCoupon') {
    return { ...state, coupon: undefined }
  }
  if (action.type === 'clear') {
    return { items: [], coupon: undefined }
  }
  return state
}

const CartContext = React.createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, undefined, () => {
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem('site-lanche-cart')
      if (raw) return JSON.parse(raw) as CartState
    }
    return { items: [] }
  })

  React.useEffect(() => {
    window.localStorage.setItem('site-lanche-cart', JSON.stringify(state))
  }, [state])

  const value: CartContextType = {
    items: state.items,
    coupon: state.coupon,
    add: product => dispatch({ type: 'add', product }),
    remove: id => dispatch({ type: 'remove', id }),
    increment: id => dispatch({ type: 'increment', id }),
    decrement: id => dispatch({ type: 'decrement', id }),
    setCoupon: code => dispatch({ type: 'setCoupon', code }),
    clearCoupon: () => dispatch({ type: 'clearCoupon' }),
    clearCart: () => dispatch({ type: 'clear' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error('CartContext não disponível')
  return ctx
}
