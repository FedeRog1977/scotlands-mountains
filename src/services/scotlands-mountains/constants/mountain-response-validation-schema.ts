import { JSONSchema } from '~/types';
import { MountainResponse } from '../types/mountain-response.js';

export const mountainResponseValidationSchema: JSONSchema<MountainResponse> = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    latitude: { type: 'number' },
    longitude: { type: 'number' },
    osGrid: { type: 'string' },
    elevation: { type: 'number' },
    prominence: { type: 'number' },
    isolation: { type: 'number' },
    summit: { type: 'string' },
    images: {
      type: 'object',
      properties: {
        summit: { type: 'string' },
        to: { type: 'string' },
        from: { type: 'string' },
        closeUp: { type: 'string' },
        randomHighlight: { type: 'string' },
        hotFemaleCompanion: { type: 'string' },
      },
      required: ['closeUp', 'from', 'hotFemaleCompanion', 'randomHighlight', 'summit', 'to'],
    },
  },
  required: [
    'elevation',
    'images',
    'isolation',
    'latitude',
    'longitude',
    'name',
    'osGrid',
    'prominence',
    'summit',
  ],
};
