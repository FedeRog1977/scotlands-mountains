export type MountainResponse = {
  name: string;
  latitude: number;
  longitude: number;
  osGrid: string;
  elevation: number;
  prominence: number;
  isolation: number;
  summit: string;
  images: {
    summit: string;
    to: string;
    from: string;
    closeUp: string;
    randomHighlight: string;
    hotFemaleCompanion: string;
  };
};
