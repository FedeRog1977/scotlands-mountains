import { ReactElement } from 'react';
import { facade } from '~/facade';
import { getRandomValueOfArray } from '~/utils';

export const dynamic = 'force-dynamic';

const Page = async (): Promise<ReactElement> => {
  const munroNames = await facade.getMunroNames();

  const paths = [];
  for (const object of munroNames) {
    paths.push(object.path);
  }
  const randomValueOfArray = getRandomValueOfArray(paths);
  const munroId = paths[randomValueOfArray] ?? '';
  const munro = await facade.getMunro(munroId);

  return <>Random Munro: {JSON.stringify(munro)}</>;
};

export default Page;
