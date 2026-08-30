import { ReactElement } from 'react';
import { getRandomValueOfArray } from '~/utils';

export const dynamic = 'force-dynamic';

const Page = async (): Promise<ReactElement> => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const response1 = await fetch('http://localhost:3000/api/munros/names', {
    method: 'GET',
    headers: { 'content-type': 'application/json' },
  }).then(async (responseJSON) => responseJSON.json());

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
  const responseData1: Array<{ name: string; path: string }> = response1.body;

  const paths = [];
  for (const object of responseData1) {
    paths.push(object.path);
  }
  const randomValueOfArray = getRandomValueOfArray(paths);
  const munroId = paths[randomValueOfArray];

  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion, @typescript-eslint/no-unsafe-assignment
  const response2 = await fetch(`http://localhost:3000/api/munros/${munroId!}`, {
    method: 'GET',
    headers: { 'content-type': 'application/json' },
  }).then(async (responseJSON) => responseJSON.json());

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const responseData2: {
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
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  } = response2.body;

  return <>Random Munro: {JSON.stringify(responseData2)}</>;
};

export default Page;
