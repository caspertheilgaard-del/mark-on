import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { altForslagEndpoint } from '../lib/altForslag'
import { altForslagAktiv } from '../lib/altForslagAktiv'
import { billedTjek } from '../lib/billeder'
import { offentligLaesning } from '../lib/toFaktor'

export const ALT_FORSLAG = '/components/AltForslag#AltForslag'
const STATIC_DIR = 'media'

/*
 * Billeder. Astro laver selv de optimerede størrelser til websitet, så her laves ingen ekstra størrelser.
 * - Fokuspunkt og beskæring (Payload): websitet bruger fokuspunktet som udsnit, hvor billedet beskæres,
 *   når "Billedudsnit" i billedfeltet er tomt. Standard er midten (50/50), som ikke ændrer noget.
 * - Ved upload: for smalle billeder afvises, meget store skaleres ned (src/lib/billeder.ts).
 * - Forslag til alt-tekst med Claude, når ANTHROPIC_API_KEY er sat (src/lib/altForslag.ts).
 * PDF og video ligger i samlingen Filer, så de aldrig dukker op, hvor man vælger et billede.
 */
export const Medier: CollectionConfig = {
  slug: 'medier',
  labels: { singular: 'Medie', plural: 'Medier' },
  // Mapper: kun til overblik i CMS'et. Filnavn og adresse ændres ikke, når et billede flyttes, så websitet viser det stadig.
  folders: true,
  admin: {
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
    description:
      'Billeder til websitet. Klik på billedet og vælg fokuspunkt (det vigtige i billedet), så beskæres det rigtigt overalt. Meget store billeder bliver gjort mindre automatisk.',
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isAdmin,
  },
  hooks: { beforeOperation: [billedTjek] },
  endpoints: [altForslagEndpoint(STATIC_DIR)],
  upload: {
    // Uden S3 (Supabase) gemmes filerne lokalt her.
    staticDir: STATIC_DIR,
    mimeTypes: ['image/*'],
    focalPoint: true,
    crop: true,
  },
  fields: [
    {
      name: 'alt',
      label: 'Alt-tekst',
      type: 'text',
      required: true,
      admin: {
        description: 'Beskriv billedet for dem, der ikke kan se det. Kan tilpasses, hvor billedet bruges.',
        components: { afterInput: [{ path: ALT_FORSLAG, clientProps: { aktiv: altForslagAktiv(), kilde: 'dokument' } }] },
      },
    },
  ],
}
