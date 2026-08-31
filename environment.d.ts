import { ENV, SemanticVersion } from '~/types';

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      APP_ENV: ENV;
      APP_VERSION: SemanticVersion;
      SCOTLANDS_MOUNTAINS_SERVICE_BASE_URL: string;
      OPEN_WEATHER_API_KEY: string;
      OS_API_KEY: string;
    }
  }
}
