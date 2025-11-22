'use client'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'
import React from 'react'
import { formatPhoneBR, validPhoneBR, formatCEP, validCEP, validEmail } from '../../lib/format'
import { Reveal } from '../../components/reveal'

type UserSettings = {
  name?: string
  email?: string
  phone?: string
  address?: {
    street?: string
    number?: string
    complement?: string
    neighborhood?: string
    city?: string
    state?: string
    zip?: string
  }
}

export default function ProfilePage() {
  const [data, setData] = React.useState<UserSettings>(() => {
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem('site-lanche-user')
      if (raw) return JSON.parse(raw)
    }
    return {}
  })
  const [saved, setSaved] = React.useState(false)
  const emailValid = data.email ? validEmail(data.email) : true
  const phoneValid = data.phone ? validPhoneBR(data.phone) : true
  const cepValid = data.address?.zip ? validCEP(data.address?.zip) : true

  function save() {
    window.localStorage.setItem('site-lanche-user', JSON.stringify(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function clear() {
    setOpenConfirm(true)
  }

  const [openConfirm, setOpenConfirm] = React.useState(false)

  return (
    <div className="mx-auto max-w-screen-sm px-4 sm:px-6 space-y-6">
      <Reveal><h1 className="text-2xl font-bold">Configurações do Usuário</h1></Reveal>
      <Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm">Nome</label>
          <Input value={data.name ?? ''} onChange={e => setData({ ...data, name: e.target.value })} />
        </div>
        <div>
          <label className="text-sm">E-mail</label>
          <Input type="email" value={data.email ?? ''} onChange={e => setData({ ...data, email: e.target.value })} />
          {!emailValid && <div className="text-xs text-destructive mt-1">E-mail inválido.</div>}
        </div>
        <div>
          <label className="text-sm">Telefone</label>
          <Input value={formatPhoneBR(data.phone ?? '')} onChange={e => setData({ ...data, phone: e.target.value })} />
          {!phoneValid && <div className="text-xs text-destructive mt-1">Telefone inválido.</div>}
        </div>
      </div>
      </Reveal>
      <div className="space-y-4">
        <Reveal><h2 className="text-lg font-semibold">Endereço</h2></Reveal>
        <Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm">Rua</label>
            <Input value={data.address?.street ?? ''} onChange={e => setData({ ...data, address: { ...data.address, street: e.target.value } })} />
          </div>
          <div>
            <label className="text-sm">Número</label>
            <Input value={data.address?.number ?? ''} onChange={e => setData({ ...data, address: { ...data.address, number: e.target.value } })} />
          </div>
          <div>
            <label className="text-sm">Complemento</label>
            <Input value={data.address?.complement ?? ''} onChange={e => setData({ ...data, address: { ...data.address, complement: e.target.value } })} />
          </div>
          <div>
            <label className="text-sm">Bairro</label>
            <Input value={data.address?.neighborhood ?? ''} onChange={e => setData({ ...data, address: { ...data.address, neighborhood: e.target.value } })} />
          </div>
          <div>
            <label className="text-sm">Cidade</label>
            <Input value={data.address?.city ?? ''} onChange={e => setData({ ...data, address: { ...data.address, city: e.target.value } })} />
          </div>
          <div>
            <label className="text-sm">Estado</label>
            <Input value={data.address?.state ?? ''} onChange={e => setData({ ...data, address: { ...data.address, state: e.target.value } })} />
          </div>
          <div>
            <label className="text-sm">CEP</label>
            <Input value={formatCEP(data.address?.zip ?? '')} onChange={e => setData({ ...data, address: { ...data.address, zip: e.target.value } })} />
            {!cepValid && <div className="text-xs text-destructive mt-1">CEP inválido.</div>}
          </div>
        </div>
        </Reveal>
      </div>
      <Reveal>
        <div className="flex gap-2">
          <Button onClick={save} disabled={!emailValid || !phoneValid || !cepValid}>Salvar</Button>
          <Button variant="ghost" onClick={clear}>Limpar</Button>
          {saved && <span className="text-sm text-muted-foreground">Dados salvos.</span>}
        </div>
      </Reveal>
      {openConfirm && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpenConfirm(false)} />
          <div className="absolute left-1/2 top-1/2 w-[90vw] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-background p-6 shadow-lg">
            <div className="text-lg font-semibold">Confirmar limpeza</div>
            <div className="mt-2 text-sm text-muted-foreground">Deseja limpar todos os seus dados de perfil?</div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpenConfirm(false)}>Cancelar</Button>
              <Button onClick={() => { window.localStorage.removeItem('site-lanche-user'); setData({}); setOpenConfirm(false) }}>Confirmar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
