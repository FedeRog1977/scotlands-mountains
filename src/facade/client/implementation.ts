import { OpenWeatherService, Current } from '~/services/open-weather';
import { OrdnanceSurveyService } from '~/services/ordnance-survey';
import {
  MountainNamesResponse,
  MountainResponse,
  ScotlandsMountainsService,
} from '~/services/scotlands-mountains';
import { OSMapLayer } from '~/types';
import { Interface } from '../interface.js';

type Config = {
  openWeatherService: OpenWeatherService;
  ordnanceSurveyService: OrdnanceSurveyService;
  scotlandsMountainsService: ScotlandsMountainsService;
};

export class Implementation implements Interface {
  private readonly openWeatherService: OpenWeatherService;

  private readonly ordnanceSurveyService: OrdnanceSurveyService;

  private readonly scotlandsMountainsService: ScotlandsMountainsService;

  public constructor(config: Config) {
    this.openWeatherService = config.openWeatherService;
    this.ordnanceSurveyService = config.ordnanceSurveyService;
    this.scotlandsMountainsService = config.scotlandsMountainsService;
  }

  public async getCurrentWeather(lat: string, lon: string): Promise<Current> {
    return this.openWeatherService.getCurrent(lat, lon);
  }

  public getMap(layer: OSMapLayer): string {
    return this.ordnanceSurveyService.getMap(layer);
  }

  public async getMunros(): Promise<MountainResponse[]> {
    return this.scotlandsMountainsService.getMountains('munro');
  }

  public async getMunroNames(): Promise<MountainNamesResponse[]> {
    return this.scotlandsMountainsService.getMountainNames('munro');
  }

  public async getMunro(munro: string): Promise<MountainResponse> {
    return this.scotlandsMountainsService.getMountain('munro', munro);
  }
}
