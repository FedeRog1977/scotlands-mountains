import { JSONSchema } from '~/types';
import { MountainNamesResponse } from '../types/mountain-names-response.js';

export const mountainNamesResponseValidationSchema: JSONSchema<MountainNamesResponse[]> = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      path: { type: 'string' },
    },
    required: ['name', 'path'],
  },
};
