import { JSONSchema } from '~/types';
import { MountainResponse } from '../types/mountain-response.js';
import { mountainResponseValidationSchema } from './mountain-response-validation-schema.js';

export const mountainsResponseValidationSchema: JSONSchema<MountainResponse[]> = {
  type: 'array',
  items: mountainResponseValidationSchema,
};
