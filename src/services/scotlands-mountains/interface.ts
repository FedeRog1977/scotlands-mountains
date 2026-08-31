import { MountainClassification } from '../../types/mountain-classification.js';
import { MountainNamesResponse } from './types/mountain-names-response.js';
import { MountainResponse } from './types/mountain-response.js';

export interface Interface {
  getMountains: (mountainClassification: MountainClassification) => Promise<MountainResponse[]>;
  getMountainNames: (
    mountainClassification: MountainClassification,
  ) => Promise<MountainNamesResponse[]>;
  getMountain: (
    mountainClassification: MountainClassification,
    mountain: string,
  ) => Promise<MountainResponse>;
}
