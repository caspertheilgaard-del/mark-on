import { APIError, type CollectionBeforeChangeHook, type CollectionConfig, type PayloadRequest } from 'payload'
import { adminOrSelf, adminOrSelfIkkePreview, isAdmin, isAdminField } from '../access'
import { apiNoegleUdenPreview } from '../lib/toFaktor'

type Data = Record<string, unknown>

/** Den gemte nøgle (krypteret og indeks), som Payload ellers aldrig viser. */
async function gemtNoegle(req: PayloadRequest, id: number | string | undefined): Promise<string | null> {
  if (id == null) return null
  const row = (await req.payload.db.findOne({ collection: 'users', where: { id: { equals: id } }, req })) as Data | null
  return typeof row?.apiKeyIndex === 'string' && row.apiKeyIndex ? row.apiKeyIndex : null
}

/*
 * En API-nøgle giver adgang uden to-trins-login (Payloads nøgle-login kræver ikke "Aktiver API-nøgle"). Derfor:
 *  - kun brugeren med rollen Preview (kun læsning) kan have en nøgle, og kun en admin kan sætte den,
 *  - skifter en bruger med nøgle rolle fra Preview, fjernes nøglen,
 *  - aktivitetsloggen får "API-nøgle ændret" (uden værdien), når nøglen sættes, skiftes eller fjernes.
 */
const tjekApiNoegle: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  // data kan indeholde hele det gemte dokument (fx enableAPIKey), så kun forskelle fra det gemte tæller.
  const d = (data ?? {}) as Data
  const org = (originalDoc ?? {}) as Data
  const rolle = (d.rolle ?? org.rolle) as string | undefined
  const foer = operation === 'update' ? await gemtNoegle(req, org.id as number | undefined) : null
  // apiKeyIndex er allerede udregnet af Payload (beforeValidate): ny nøgle = nyt indeks, fjernet = null, ellers ikke med.
  const nytIndeks = typeof d.apiKeyIndex === 'string' && d.apiKeyIndex !== '' && d.apiKeyIndex !== foer
  const slaarTil = d.enableAPIKey === true && org.enableAPIKey !== true
  if (nytIndeks || slaarTil) {
    if (rolle !== 'preview')
      throw new APIError('API-nøgle kan kun slås til for en bruger med rollen Preview (kun læsning, til forhåndsvisning af kladder).', 403, undefined, true)
    // Lokale scripts (uden bruger) må godt; i admin og API'et kun en admin.
    const erAdmin = (req.user as { rolle?: string } | null)?.rolle === 'admin' && !apiNoegleUdenPreview(req.user)
    if (req.user && !erAdmin) throw new APIError('Kun en admin kan give Preview-brugeren en API-nøgle.', 403, undefined, true)
  }
  if (rolle !== 'preview' && (foer || d.enableAPIKey === true)) {
    // Fx en admin, der skifter Preview-brugeren til Redaktør: nøglen må ikke følge med.
    d.apiKey = null
    d.apiKeyIndex = null
    d.enableAPIKey = false
  }
  const efter = 'apiKeyIndex' in d ? ((d.apiKeyIndex as string | null) || null) : foer
  if (efter !== foer && req.context) req.context.apiNoegleAendret = true
  return d
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Bruger', plural: 'Brugere' },
  admin: { useAsTitle: 'email', defaultColumns: ['name', 'email', 'rolle'], group: 'Indstillinger' },
  // API-nøgle: kun til brugeren med rollen Preview (preview-buildet henter kladder med den). Se cms/README.md.
  auth: { useAPIKey: true },
  access: {
    read: adminOrSelf,
    create: isAdmin,
    // Preview-brugeren kan aldrig ændre noget, heller ikke sin egen adgangskode eller mail.
    update: adminOrSelfIkkePreview,
    delete: isAdmin,
    // Preview-brugeren kan ikke logge ind i admin (den bruges kun med API-nøglen). En nøgle på en anden bruger giver ingen adgang.
    admin: ({ req }) => Boolean(req.user) && (req.user as { rolle?: string }).rolle !== 'preview' && !apiNoegleUdenPreview(req.user),
  },
  hooks: {
    // Den første bruger, der oprettes, bliver admin.
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
          if (totalDocs === 0) data.rolle = 'admin'
        }
        return data
      },
      tjekApiNoegle,
    ],
  },
  fields: [
    { name: 'name', label: 'Navn', type: 'text' },
    {
      name: 'rolle',
      label: 'Rolle',
      type: 'select',
      required: true,
      defaultValue: 'redaktoer',
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Redaktør', value: 'redaktoer' },
        { label: 'Preview (kun læsning med API-nøgle)', value: 'preview' },
      ],
      access: { update: isAdminField, create: isAdminField },
      admin: {
        description:
          'Admin kan også oprette brugere og slette sider. Redaktører redigerer og udgiver indhold. Preview bruges kun af preview-sitet: den kan læse kladder med en API-nøgle, men ikke logge ind i admin eller ændre noget.',
      },
    },
  ],
}
