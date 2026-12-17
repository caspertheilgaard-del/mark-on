import type { Payload } from 'payload'
import React from 'react'
import { ForkertAdresseKlient } from './ForkertAdresseKlient'

/*
 * Payload godtager kun login-cookien ved gem og udgiv, når browserens adresse står i csrf-listen (payload.config.ts).
 * På en anden adresse (fx et deploy preview eller et andet domæne) kan man logge ind og se alt, men intet kan gemmes.
 * Derfor vises en tydelig besked med linket til den rigtige adresse.
 */
export const ForkertAdresse = ({ children, payload }: { children: React.ReactNode; payload: Payload }) => (
  <ForkertAdresseKlient adresser={payload.config.csrf ?? []}>{children}</ForkertAdresseKlient>
)
