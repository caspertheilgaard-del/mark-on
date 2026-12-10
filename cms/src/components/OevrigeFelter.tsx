'use client'
import { useField } from '@payloadcms/ui'
import type { JSONFieldClientProps } from 'payload'
import React from 'react'

/** "Øvrige felter" fra formularen som en enkel liste (felt: værdi). */
export const OevrigeFelter: React.FC<JSONFieldClientProps> = ({ path, field }) => {
  const { value } = useField<Record<string, unknown> | null>({ path })
  const rows = Object.entries(value && typeof value === 'object' ? value : {})
  const vis = (v: unknown) => (Array.isArray(v) ? v.join(', ') : typeof v === 'object' && v ? JSON.stringify(v) : String(v ?? ''))
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ marginBottom: 6 }}>{typeof field?.label === 'string' ? field.label : 'Øvrige felter'}</div>
      {rows.length ? (
        <dl style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '4px 16px', margin: 0 }}>
          {rows.map(([k, v]) => (
            <React.Fragment key={k}>
              <dt style={{ fontWeight: 600 }}>{k.charAt(0).toUpperCase() + k.slice(1)}</dt>
              <dd style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{vis(v)}</dd>
            </React.Fragment>
          ))}
        </dl>
      ) : (
        <div style={{ color: '#8A6A66' }}>Ingen</div>
      )}
    </div>
  )
}
