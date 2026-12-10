'use client'
import { useField } from '@payloadcms/ui'
import type { TextFieldClientProps } from 'payload'
import React from 'react'

/** Link til dokumentet i aktivitetsloggen. */
export const AktivitetLink: React.FC<TextFieldClientProps> = ({ path }) => {
  const { value } = useField<string>({ path })
  if (!value) return null
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>Link i admin</div>
      <a href={value} style={{ color: '#9D5656' }}>
        Åbn dokumentet
      </a>
    </div>
  )
}
