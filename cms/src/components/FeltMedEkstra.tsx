'use client'
import { TextareaInput, TextInput, useField } from '@payloadcms/ui'
import { mergeFieldStyles } from '@payloadcms/ui/shared'
import type { TextareaFieldClientProps, TextFieldClientProps } from 'payload'
import React, { useCallback } from 'react'

/*
 * Payloads eget tekst- og tekstområdefelt med ekstra indhold før eller efter selve feltet
 * (mellem feltets navn og beskrivelse). Bruges af LinkVaelger og FormatFelt.
 */

type Props = (TextFieldClientProps | TextareaFieldClientProps) & {
  before?: React.ReactNode
  after?: React.ReactNode
  /** Klasse og ref på indpakningen (som er det, Payload giver afstand og bredde i en række). */
  className: string
  wrapRef?: React.Ref<HTMLDivElement>
}

export function FeltMedEkstra({ before, after, className, wrapRef, ...props }: Props) {
  const { field, path: pathFromProps, readOnly, validate } = props as TextFieldClientProps
  const f = field as TextFieldClientProps['field'] & { type?: string; admin?: { rows?: number; placeholder?: string; className?: string; description?: unknown } }
  const memoizedValidate = useCallback(
    (value: unknown, options: Record<string, unknown>) =>
      typeof validate === 'function' ? (validate as (v: unknown, o: unknown) => unknown)(value, { ...options, required: f.required }) : true,
    [validate, f.required],
  )
  const { customComponents, disabled, path, setValue, showError, value } = useField<string>({
    potentiallyStalePath: pathFromProps,
    validate: memoizedValidate as never,
  })
  const { AfterInput, BeforeInput, Description, Error, Label } = (customComponents ?? {}) as Record<string, React.ReactNode>
  const common = {
    AfterInput: (
      <>
        {AfterInput}
        {after}
      </>
    ),
    BeforeInput: (
      <>
        {BeforeInput}
        {before}
      </>
    ),
    className: f.admin?.className,
    Description,
    description: f.admin?.description as never,
    Error,
    Label,
    label: f.label as never,
    localized: f.localized,
    path,
    readOnly: readOnly || disabled,
    required: f.required,
    showError,
    value: value || '',
  }
  return (
    <div ref={wrapRef} className={`field-type ${className}`} style={mergeFieldStyles(field as never)}>
      {(f.type as string) === 'textarea' ? (
        <TextareaInput {...common} placeholder={f.admin?.placeholder as never} rows={f.admin?.rows} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setValue(e.target.value)} />
      ) : (
        <TextInput {...common} placeholder={f.admin?.placeholder as never} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)} />
      )}
    </div>
  )
}
