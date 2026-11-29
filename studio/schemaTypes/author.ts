import {defineField, defineType} from 'sanity'

//TODO: Later if its a wanted feature.
export const authorType = defineType({
  name: 'author',
  title: 'Author',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'avatar',
      type: 'image',
      hidden: true,
    }),
  ],
})
