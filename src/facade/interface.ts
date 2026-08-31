import { Current } from '~/services/open-weather';
import { MountainResponse } from '~/services/scotlands-mountains';
import { OSMapLayer } from '~/types';
import { MountainNamesResponse } from '../services/scotlands-mountains/types/mountain-names-response.js';

export interface Interface {
  getCurrentWeather: (lat: string, lon: string) => Promise<Current>;
  getMap: (layer: OSMapLayer) => string;
  getMunros: () => Promise<MountainResponse[]>;
  getMunroNames: () => Promise<MountainNamesResponse[]>;
  getMunro: (munro: string) => Promise<MountainResponse>;
}
