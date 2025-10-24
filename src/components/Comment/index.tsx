import { Block } from 'payload'

export const Comment: Block = {
  slug: 'comment',
  labels: {
    singular: {
      en: 'Comment Block',
      de: 'Kommentar Block',
    },
    plural: {
      en: 'Comment Blocks',
      de: 'Kommentar Blöcke',
    },
  },
  fields: [
    {
      name: 'comments',
      type: 'array',
      labels: {
        singular: {
          en: 'Comment',
          de: 'Kommentar',
        },
        plural: {
          en: 'Comments',
          de: 'Kommentare',
        },
      },
      minRows: 1,
      // admin: {
      //   initCollapsed: false,
      // },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'author',
              type: 'relationship',
              relationTo: 'users',
              required: true,
              defaultValue: ({ user }) => user?.id,
              admin: {
                readOnly: true,
                width: '50%',
              },
            },
            {
              name: 'createdAt',
              type: 'date',
              defaultValue: () => new Date().toISOString(),
              admin: {
                readOnly: true,
                width: '50%',
                date: {
                  pickerAppearance: 'dayAndTime',
                },
              },
            },
          ],
        },
        {
          name: 'content',
          type: 'textarea',
          required: true,
          label: {
            en: 'Comment',
            de: 'Kommentar',
          },
          admin: {
            rows: 3,
          },
        },
      ],
    },
  ],
  jsx: {
    /**
     * Convert from Lexical -> MDX:
     * <CommentBlock comments={[...]} />
     */
    export: ({ fields }) => {
      const comments =
        fields.comments?.map((comment: any) => ({
          author: comment.author,
          content: comment.content,
          createdAt: comment.createdAt,
        })) || []

      return {
        children: '',
        props: {
          comments,
        },
      }
    },
    /**
     * Convert from MDX -> Lexical:
     */
    import: ({ props }) => {
      const comments =
        props?.comments?.map((comment: any) => ({
          author: comment.author,
          content: comment.content,
          createdAt: comment.createdAt,
        })) || []

      return {
        comments,
      }
    },
  },
}
