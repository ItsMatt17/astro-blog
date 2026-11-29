import {defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'description',
      type: 'string',
      validation: (rule) => rule.required().max(80),
      description: 'Will be rendered on the home page below the title of the article',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      description: 'Represents the unique URL location of the article www.example.com/post/<slug>',
      validation: (rule) => rule.required().error('Slugs are required fields.'),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      type: 'image',
      hidden: true,
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Heading 1', value: 'h2'},
            {title: 'Heading 2', value: 'h3'},
            {title: 'Heading 3', value: 'h4'},
            {title: 'Quote', value: 'blockquote'},
          ],
        },
      ],
      validation: (rule) => rule.required().error('The body is a required field.'),
    }),
  ],
})
