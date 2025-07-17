export default {
  openapi: '3.0.0',
  paths: {
    '/': {
      get: {
        operationId: 'getUsers',
        parameters: [],
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/UserDto' } } },
            },
          },
        },
        tags: ['App'],
      },
      post: {
        operationId: 'createUser',
        parameters: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/CreateUserDto' } } },
        },
        responses: {
          '200': {
            description: '',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/UserDto' } } },
          },
        },
        tags: ['App'],
      },
    },
    '/{userId}': {
      get: {
        operationId: 'getUser',
        parameters: [{ name: 'userId', required: true, in: 'path', schema: { type: 'string' } }],
        responses: {
          '200': {
            description: '',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/UserDto' } } },
          },
        },
        tags: ['App'],
      },
      put: {
        operationId: 'updateUser',
        parameters: [{ name: 'userId', required: true, in: 'path', schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UpdateUserDto' } } },
        },
        responses: {
          '200': {
            description: '',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/UserDto' } } },
          },
        },
        tags: ['App'],
      },
    },
  },
  info: { title: '', version: '1.0.0' },
  components: {
    schemas: {
      UserDto: {
        type: 'object',
        properties: { id: { type: 'string' }, email: { type: 'string' }, createdAt: { type: 'string' } },
        required: ['id', 'email', 'createdAt'],
        additionalProperties: false,
      },
      CreateUserDto: {
        type: 'object',
        properties: {
          email: {
            type: 'string',
            format: 'email',
            pattern:
              "^(?!\\.)(?!.*\\.\\.)([A-Za-z0-9_'+\\-\\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
          },
        },
        required: ['email'],
        additionalProperties: false,
      },
      UpdateUserDto: {
        type: 'object',
        properties: {
          email: {
            type: 'string',
            format: 'email',
            pattern:
              "^(?!\\.)(?!.*\\.\\.)([A-Za-z0-9_'+\\-\\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
          },
        },
        required: ['email'],
        additionalProperties: false,
      },
    },
  },
}
