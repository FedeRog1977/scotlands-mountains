import { NextResponse } from 'next/server.js';
import { getSanitizedUrlGaelicEnglishString } from '~/utils';

// @ts-expect-error: this is fine
import munroData from '../../../../data/mountains/munros.json'; // with { type:"json" };

export const GET = (): Response => {
  try {
    const names = [];
    for (const object of munroData) {
      names.push({ name: object.name, path: getSanitizedUrlGaelicEnglishString(object.name) });
    }

    return NextResponse.json({ message: 'OK', status: 200, body: names });
  } catch (error) {
    return NextResponse.json({ message: 'Error', status: 500, error });
  }
};
