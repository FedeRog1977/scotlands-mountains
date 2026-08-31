/* eslint-disable no-console */

import fetch from 'node-fetch';
import { Validator } from '~/services/validator-ajv';
import { MountainClassification } from '../../types/mountain-classification.js';
import { mountainNamesResponseValidationSchema } from './constants/mountain-names-response-validation-schema.js';
import { mountainResponseValidationSchema } from './constants/mountain-response-validation-schema.js';
import { mountainsResponseValidationSchema } from './constants/mountains-response-validation-schema.js';
import { nextApiResponseValidationSchema } from './constants/next-api-response-validation-schema.js';
import { Interface } from './interface.js';
import { MountainNamesResponse } from './types/mountain-names-response.js';
import { MountainResponse } from './types/mountain-response.js';

type Config = {
  baseUrl: string;
  validator: Validator;
};

export class Implementation implements Interface {
  private readonly baseUrl: string;

  private readonly validator: Validator;

  public constructor(config: Config) {
    this.baseUrl = config.baseUrl;
    this.validator = config.validator;
  }

  private get mountainUrl(): string {
    return `${this.baseUrl}/:classification`;
  }

  public async getMountains(
    mountainClassification: MountainClassification,
  ): Promise<MountainResponse[]> {
    const apiUrl = `${this.mountainUrl.replace(':classification', mountainClassification)}s`;

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: { 'content-type': 'application/json' },
    });

    const responseData = await response.json();

    const validResponseData = await this.validator.validate(
      responseData,
      nextApiResponseValidationSchema,
    );

    const validMountainsResponseData = await this.validator.validate(
      validResponseData.body,
      mountainsResponseValidationSchema,
    );

    try {
      return validMountainsResponseData;
    } catch (error: unknown) {
      console.log(error);

      throw new Error('Invalid mountains data received');
    }
  }

  public async getMountainNames(
    mountainClassification: MountainClassification,
  ): Promise<MountainNamesResponse[]> {
    const apiUrl = `${this.mountainUrl.replace(':classification', mountainClassification)}s/names`;

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: { 'content-type': 'application/json' },
    });

    const responseData = await response.json();

    const validResponseData = await this.validator.validate(
      responseData,
      nextApiResponseValidationSchema,
    );

    const validMountainsResponseData = await this.validator.validate(
      validResponseData.body,
      mountainNamesResponseValidationSchema,
    );

    try {
      return validMountainsResponseData;
    } catch (error: unknown) {
      console.log(error);

      throw new Error('Invalid mountain names data received');
    }
  }

  public async getMountain(
    mountainClassification: MountainClassification,
    mountain: string,
  ): Promise<MountainResponse> {
    const apiUrl = `${this.mountainUrl.replace(
      ':classification',
      mountainClassification,
    )}s/${mountain}`;

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: { 'content-type': 'application/json' },
    });

    const responseData = await response.json();

    const validResponseData = await this.validator.validate(
      responseData,
      nextApiResponseValidationSchema,
    );

    const validMountainResponseData = await this.validator.validate(
      validResponseData.body,
      mountainResponseValidationSchema,
    );

    try {
      return validMountainResponseData;
    } catch (error: unknown) {
      console.log(error);

      throw new Error('Invalid mountain data received');
    }
  }
}
