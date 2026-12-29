'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { ExtensionPopupDemo } from '@/components/extension-popup-demo'
import type { ExtensionStatus } from '@/components/ExtensionPopup'

function PopupInner() {
  const searchParams = useSearchParams()
  const state = searchParams.get('state')
  const initialStatus: ExtensionStatus =
    state === 'scanning' || state === 'done' ? state : 'idle'

  return (
    <main className="flex min-h-screen w-full items-start justify-center bg-zinc-950 sm:items-center sm:p-6">
      <ExtensionPopupDemo initialStatus={initialStatus} />
    </main>
  )
}

export default function PopupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950" />}>
      <PopupInner />
    </Suspense>
  )
}
