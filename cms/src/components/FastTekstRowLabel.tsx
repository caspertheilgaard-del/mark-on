'use client'
import { useRowLabel } from '@payloadcms/ui'
import React from 'react'

export const FastTekstRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ navn?: string; vaerdi?: string }>()
  if (!data?.navn) return <span>Tekst {(rowNumber ?? 0) + 1}</span>
  return (
    <span>
      <code>{`{${data.navn}}`}</code> = {data.vaerdi}
    </span>
  )
}
