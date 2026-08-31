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
    <div>
      Munro: {JSON.stringify(munro)}
      <br />
      {/* @ts-expect-error: this is fine */}
      <Image src={munro.images.closeUp} width={800} height={600} alt="close-up-munro-image" />
      {/* @ts-expect-error: this is fine */}
      <Image src={munro.images.from} width={800} height={600} alt="from-munro-image" />
      {/* @ts-expect-error: this is fine */}
      <Image
        src={munro.images.hotFemaleCompanion}
        width={800}
        height={600}
        alt="hot-female-companion-munro-image"
      />
      {/* @ts-expect-error: this is fine */}
      <Image
        src={munro.images.randomHighlight}
        width={800}
        height={600}
        alt="random-highlight-munro-image"
      />
      {/* @ts-expect-error: this is fine */}
      <Image src={munro.images.summit} width={800} height={600} alt="summit-munro-image" />
      {/* @ts-expect-error: this is fine */}
      <Image src={munro.images.to} width={800} height={600} alt="to-munro-image" />
    </div>
  );
};

export default Page;
