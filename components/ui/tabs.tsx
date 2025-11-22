'use client'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { clsx } from 'clsx'
import React from 'react'

export const Tabs = TabsPrimitive.Root

export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={clsx('inline-flex w-full h-10 items-center justify-center gap-2 rounded-md bg-secondary p-1 text-muted-foreground flex-wrap', className)}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={clsx('inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all duration-200 hover:opacity-80 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-primary/30', className)}
      {...props}
    />
  )
}

export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content className={clsx('mt-4 transition-opacity duration-200 data-[state=inactive]:opacity-0 data-[state=active]:opacity-100', className)} {...props} />
  )
}
