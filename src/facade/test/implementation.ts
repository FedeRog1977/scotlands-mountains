import { Current } from '~/services/open-weather';
import { MountainNamesResponse, MountainResponse } from '~/services/scotlands-mountains';
import { Interface } from '../interface.js';
import { mockCurrentWeather } from './data/mock-current.js';
import { mockMap } from './data/mock-map.js';
import { mockMountainNameResponse } from './data/mock-mountain-name-response.js';
import { mockMountainResponse } from './data/mock-mountain-response.js';

export class Implementation implements Interface {
  public async getCurrentWeather(): Promise<Current> {
    return Promise.resolve(mockCurrentWeather);
  }

  public getMap(): string {
    return mockMap;
  }

  public async getMunros(): Promise<MountainResponse[]> {
    return Promise.resolve([mockMountainResponse, mockMountainResponse, mockMountainResponse]);
  }

  public async getMunroNames(): Promise<MountainNamesResponse[]> {
    return Promise.resolve([
      mockMountainNameResponse,
      mockMountainNameResponse,
      mockMountainNameResponse,
    ]);
  }

  public async getMunro(): Promise<MountainResponse> {
    return Promise.resolve(mockMountainResponse);
  }
}
