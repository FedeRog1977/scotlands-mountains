import { JSONSchema } from '~/types';
import { NextApiResponse } from '../types/next-api-response.js';

export const nextApiResponseValidationSchema: JSONSchema<NextApiResponse> = {
  type: 'object',
  properties: {
    message: { type: 'string' },
    status: { type: 'number' },
    body: {
      oneOf: [
        // @ts-expect-error: this is fine
        { type: 'object' },
        { type: 'array', items: { type: 'object' } },
        // @ts-expect-error: this is fine
        { type: 'string' },
        // @ts-expect-error: this is fine
        { type: 'number' },
      ],
    },
  },
  required: ['body', 'message', 'status'],
};
