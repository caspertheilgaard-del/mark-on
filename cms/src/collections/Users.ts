import { APIError, type CollectionConfig } from 'payload'
import { adminOrSelf, isAdmin, isAdminField } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Bruger', plural: 'Brugere' },
  admin: { useAsTitle: 'email', defaultColumns: ['name', 'email', 'rolle'], group: 'Indstillinger' },
  // API-nøgle: kun til brugeren med rollen Preview (preview-buildet henter kladder med den). Se cms/README.md.
  auth: { useAPIKey: true },
  access: {
    read: adminOrSelf,
    create: isAdmin,
    update: adminOrSelf,
    delete: isAdmin,
    // Preview-brugeren kan ikke logge ind i admin (den bruges kun med API-nøglen).
    admin: ({ req }) => Boolean(req.user) && (req.user as { rolle?: string }).rolle !== 'preview',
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
      // En API-nøgle giver adgang uden to-trins-login. Derfor kun til rollen Preview, som kun kan læse.
      ({ data, originalDoc }) => {
        const rolle = data?.rolle ?? originalDoc?.rolle
        if ((data?.enableAPIKey ?? originalDoc?.enableAPIKey) && rolle !== 'preview')
          throw new APIError('API-nøgle kan kun slås til for en bruger med rollen Preview (kun læsning, til forhåndsvisning af kladder).', 400, undefined, true)
        return data
      },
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
