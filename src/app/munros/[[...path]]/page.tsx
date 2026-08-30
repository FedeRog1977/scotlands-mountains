import { ReactElement } from 'react';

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

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const response = await fetch(`http://localhost:3000/api/munros/${munroId}`, {
    method: 'GET',
    headers: { 'content-type': 'application/json' },
  }).then(async (responseJSON) => responseJSON.json());

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const responseData: {
    name: string;
    latitude: number;
    longitude: number;
    osGrid: string;
    elevation: number;
    prominence: number;
    isolation: number;
    summit: string;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  } = response.body;

  return <>Path Munro: {JSON.stringify(responseData)}</>;
};

export default Page;
