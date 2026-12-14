import {
  once,
} from 'node:events'

import express from 'express'

import graphqlUploadExpressWithResolvingContentType from '../../../../../lib/server/graphql/middleware/graphqlUploadExpressWithResolvingContentType'

describe('graphqlUploadExpressWithResolvingContentType', () => {
  describe('to be a function', () => {
    const cases = [
      {
        params: {
          options: {},
        },
      },
      {
        params: {
          options: {
            maxFileSize: 10000,
          },
        },
      },
      {
        params: {
          options: {
            maxFileSize: 10000000,
            maxFiles: 10,
          },
        },
      },
    ]
    test.each(cases)('options: $params.options', ({ params }) => {
      const actual = graphqlUploadExpressWithResolvingContentType(params.options)

      expect(actual)
        .toBeInstanceOf(Function)
    })
  })

  describe('to set `application/json`', () => {
    const expressRequestMock = {
      is (contentType) {
        return this.headers['content-type'] === contentType
      },
      on () {
        return this
      },
    }

    /**
     * @type {Array<{
     *   params: {
     *     options: Parameters<graphqlUploadExpressWithResolvingContentType>[0],
     *     expressRequest: ExpressType.Request,
     *   },
     * }>}
     */
    const cases = /** @type {Array<*>} */ ([
      {
        params: {
          options: {
            maxFileSize: 10000000,
            maxFiles: 10,
          },
          expressRequest: {
            __proto__: expressRequestMock,

            headers: {
              'content-type': 'application/json',
            },
          },
        },
      },
    ])

    test.each(cases)('options: $params.options', async ({ params }) => {
      const expected = 'application/json'

      const middleware = graphqlUploadExpressWithResolvingContentType(params.options)

      await new Promise(resolve => {
        middleware(
          params.expressRequest,
          /** @type {ExpressType.Response} */ ({}),
          resolve
        )
      })

      expect(params.expressRequest.headers['content-type'])
        .toBe(expected)
    })
  })
})

describe('graphqlUploadExpressWithResolvingContentType', () => {
  describe('default export', () => {
    describe('when graphql-upload accepts a multipart request', () => {
      const cases = [
        {
          input: {
            options: {
              maxFileSize: 10000,
            },
            body: [
              '--sample-boundary',
              'Content-Disposition: form-data; name="operations"',
              '',
              '{"query":"mutation ($file: Upload!) { upload(file: $file) }","variables":{"file":null}}',
              '--sample-boundary',
              'Content-Disposition: form-data; name="map"',
              '',
              '{"0":["variables.file"]}',
              '--sample-boundary',
              'Content-Disposition: form-data; name="0"; filename="sample.txt"',
              'Content-Type: text/plain',
              '',
              'sample content',
              '--sample-boundary--',
              '',
            ].join('\r\n'),
          },
          expected: {
            status: 200,
            body: {
              contentType: 'application/json',
            },
          },
        },
        {
          input: {
            options: {
              maxFileSize: 10000000,
              maxFiles: 10,
            },
            body: [
              '--sample-boundary',
              'Content-Disposition: form-data; name="operations"',
              '',
              '{"query":"query { hello }"}',
              '--sample-boundary',
              'Content-Disposition: form-data; name="map"',
              '',
              '{}',
              '--sample-boundary--',
              '',
            ].join('\r\n'),
          },
          expected: {
            status: 200,
            body: {
              contentType: 'application/json',
            },
          },
        },
      ]

      test.each(cases)('options: $input.options', async ({ input, expected }) => {
        const server = express()
          .use(graphqlUploadExpressWithResolvingContentType(input.options))
          .use((req, res) => {
            res.json({
              contentType: req.headers['content-type'],
            })
          })
          .use((error, req, res, next) => {
            res.json({
              message: error.message,
            })
          })
          .listen(0, '127.0.0.1')

        await once(server, 'listening')

        const { port } = /** @type {import('node:net').AddressInfo} */ (server.address())

        const response = await fetch(`http://127.0.0.1:${port}/`, {
          method: 'POST',
          headers: {
            'content-type': 'multipart/form-data; boundary=sample-boundary',
          },
          body: input.body,
        })
        const body = await response.json()

        server.closeAllConnections()
        server.close()

        expect(response.status)
          .toBe(expected.status)
        expect(body)
          .toStrictEqual(expected.body)
      })
    })
  })
})

describe('graphqlUploadExpressWithResolvingContentType', () => {
  describe('default export', () => {
    describe('when graphql-upload refuses a multipart request', () => {
      const cases = [
        {
          input: {
            options: {
              maxFieldSize: 10,
            },
            body: [
              '--sample-boundary',
              'Content-Disposition: form-data; name="operations"',
              '',
              '{"query":"query { hello }"}',
              '--sample-boundary--',
              '',
            ].join('\r\n'),
          },
          expected: {
            status: 413,
            body: {
              message: 'The ‘operations’ multipart field value exceeds the 10 byte size limit.',
            },
          },
        },
        {
          input: {
            options: {
              maxFileSize: 10000000,
              maxFiles: 1,
            },
            body: [
              '--sample-boundary',
              'Content-Disposition: form-data; name="operations"',
              '',
              '{"query":"mutation ($files: [Upload!]!) { upload(files: $files) }","variables":{"files":[null,null]}}',
              '--sample-boundary',
              'Content-Disposition: form-data; name="map"',
              '',
              '{"0":["variables.files.0"],"1":["variables.files.1"]}',
              '--sample-boundary--',
              '',
            ].join('\r\n'),
          },
          expected: {
            status: 413,
            body: {
              message: '1 max file uploads exceeded.',
            },
          },
        },
      ]

      test.each(cases)('options: $input.options', async ({ input, expected }) => {
        const server = express()
          .use(graphqlUploadExpressWithResolvingContentType(input.options))
          .use((req, res) => {
            res.json({
              contentType: req.headers['content-type'],
            })
          })
          .use((error, req, res, next) => {
            res.json({
              message: error.message,
            })
          })
          .listen(0, '127.0.0.1')

        await once(server, 'listening')

        const { port } = /** @type {import('node:net').AddressInfo} */ (server.address())

        const response = await fetch(`http://127.0.0.1:${port}/`, {
          method: 'POST',
          headers: {
            'content-type': 'multipart/form-data; boundary=sample-boundary',
          },
          body: input.body,
        })
        const body = await response.json()

        server.closeAllConnections()
        server.close()

        expect(response.status)
          .toBe(expected.status)
        expect(body)
          .toStrictEqual(expected.body)
      })
    })
  })
})
