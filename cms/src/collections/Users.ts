import type { CollectionConfig } from 'payload'
import { adminOrSelf, isAdmin, isAdminField } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Bruger', plural: 'Brugere' },
  admin: { useAsTitle: 'email', defaultColumns: ['name', 'email', 'rolle'], group: 'Indstillinger' },
  auth: true,
  access: {
    read: adminOrSelf,
    create: isAdmin,
    update: adminOrSelf,
    delete: isAdmin,
    admin: ({ req }) => Boolean(req.user),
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
      ],
      access: { update: isAdminField, create: isAdminField },
      admin: { description: 'Admin kan også oprette brugere og slette sider. Redaktører redigerer og udgiver indhold.' },
    },
  ],
}
