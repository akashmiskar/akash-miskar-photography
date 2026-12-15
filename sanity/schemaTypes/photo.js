import { defineField, defineType } from 'sanity';

export const photoType = defineType({
  name: 'photo',
  title: 'Photo',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title (optional)',
      type: 'string',
      description: 'e.g. Royal Wedding Vows, Sunset Pre-Wedding',
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Show on Homepage',
      type: 'boolean',
      initialValue: true,
      description: 'Turn on to feature this photo in the homepage portfolio grid.',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 10,
      description: 'Lower numbers appear first.',
    }),
  ],
  preview: {
    select: { title: 'title', category: 'category.name', media: 'image', featured: 'featured' },
    prepare({ title, category, media, featured }) {
      return {
        title: title || 'Untitled Photo',
        subtitle: `${category || 'Uncategorized'}${featured ? ' · ★ Homepage' : ''}`,
        media,
      };
    },
  },
});
