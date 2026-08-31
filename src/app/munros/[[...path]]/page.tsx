import Image from 'next/image.js';
import { ReactElement } from 'react';
import { facade } from '~/facade';

type PageParams = {
  path?: string[];
};

export type PageProps = {
  params: Promise<PageParams>;
  // searchParams: Promise<SearchParams>;
};

const Page = async ({ params }: PageProps): Promise<ReactElement> => {
  const { path = [] } = await params;

  const urlSegments = path;
  const munroId = decodeURI(urlSegments[urlSegments.length - 1] ?? '');
  const munro = await facade.getMunro(munroId);

  return (
    <>
      Path Munro: {JSON.stringify(munro)}
      <br />
      {/* @ts-expect-error: this is fine */}
      <Image src={munro.images.hotFemaleCompanion} width={800} height={600} alt="munro-image" />
    </>
  );
};

export default Page;
