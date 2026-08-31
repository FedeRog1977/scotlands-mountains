import { MountainResponse } from '~/services/scotlands-mountains';

export const mockMountainResponse: MountainResponse = {
  name: 'Mock Munro',
  latitude: 50.5,
  longitude: -12.5,
  osGrid: 'mock-os-grid',
  elevation: 42069,
  prominence: 42069,
  isolation: 42069,
  summit: 'Cairn',
  images: {
    summit: 'https://example.com',
    to: 'https://example.com',
    from: 'https://example.com',
    closeUp: 'https://example.com',
    randomHighlight: 'https://example.com',
    hotFemaleCompanion: 'https://example.com',
  },
};
