import {defineArrayMember, defineType, defineField} from 'sanity'
import {tableRows, videoEmbed} from '../../../../articleBlocks'

/**
 * This is the schema definition for the rich text fields used for
 * for this blog studio. When you import it in schemas.js it can be
 * reused in other parts of the studio with:
 *  {
 *    name: 'someName',
 *    title: 'Some title',
 *    type: 'blockContent'
 *  }
 *
 * Learn more: https://www.sanity.io/docs/block-content
 */
export const blockContent = defineType({
  title: 'Block Content',
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'image',
      title: 'Image',
      validation: rule => rule.assetRequired(),
      fields: [
        defineField({name: 'alt', title: 'Alternative text', type: 'string', validation: rule => rule.required()}),
        defineField({name: 'caption', type: 'string'}),
      ],
      preview: {select: {title: 'alt', media: 'asset'}},
    }),
    defineArrayMember({
      type: 'object',
      name: 'video',
      title: 'Video',
      fields: [
        defineField({name: 'title', type: 'string', validation: rule => rule.required()}),
        defineField({
          name: 'url',
          title: 'Public YouTube or Vimeo URL',
          type: 'url',
          validation: rule => rule.required().custom(link =>
            !link || videoEmbed(link) ? true : 'Enter an HTTPS YouTube or Vimeo video link.',
          ),
        }),
      ],
      preview: {select: {title: 'title', subtitle: 'url'}},
    }),
    defineArrayMember({
      type: 'object',
      name: 'dataTable',
      title: 'Table',
      fields: [
        defineField({name: 'caption', type: 'string'}),
        defineField({
          name: 'data',
          title: 'Table rows',
          description: 'Paste spreadsheet cells or separate columns with |. Use the first line for headings and one line per row.',
          type: 'text',
          rows: 7,
          validation: rule => rule.required().custom(text => {
            const [head, ...rows] = tableRows(text)
            if (!head || head.length < 2 || head.includes('') || !rows.length)
              return 'Include at least two column headings and one data row.'
            return rows.every(row => row.length === head.length) || 'Each row needs one cell per heading.'
          }),
        }),
      ],
      preview: {
        select: {caption: 'caption', data: 'data'},
        prepare: ({caption, data}) => ({title: caption || 'Table', subtitle: tableRows(data)[0]?.join(' / ')}),
      },
    }),
    defineArrayMember({
      type: 'block',
      marks: {
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              defineField({
                name: 'linkType',
                title: 'Link Type',
                type: 'string',
                initialValue: 'href',
                options: {
                  list: [
                    {title: 'URL', value: 'href'},
                    {title: 'Page', value: 'page'},
                    {title: 'Post', value: 'post'},
                  ],
                  layout: 'radio',
                },
              }),
              defineField({
                name: 'href',
                title: 'URL',
                type: 'url',
                hidden: ({parent}) => parent?.linkType !== 'href' && parent?.linkType != null,
                validation: (Rule) =>
                  Rule.custom((value, context: any) => {
                    if (context.parent?.linkType === 'href' && !value) {
                      return 'URL is required when Link Type is URL'
                    }
                    return true
                  }),
              }),
              defineField({
                name: 'page',
                title: 'Page',
                type: 'reference',
                to: [{type: 'page'}],
                hidden: ({parent}) => parent?.linkType !== 'page',
                validation: (Rule) =>
                  Rule.custom((value, context: any) => {
                    if (context.parent?.linkType === 'page' && !value) {
                      return 'Page reference is required when Link Type is Page'
                    }
                    return true
                  }),
              }),
              defineField({
                name: 'post',
                title: 'Post',
                type: 'reference',
                to: [{type: 'post'}],
                hidden: ({parent}) => parent?.linkType !== 'post',
                validation: (Rule) =>
                  Rule.custom((value, context: any) => {
                    if (context.parent?.linkType === 'post' && !value) {
                      return 'Post reference is required when Link Type is Post'
                    }
                    return true
                  }),
              }),
              defineField({
                name: 'openInNewTab',
                title: 'Open in new tab',
                type: 'boolean',
                initialValue: false,
              }),
            ],
          },
        ],
      },
    }),
  ],
})
