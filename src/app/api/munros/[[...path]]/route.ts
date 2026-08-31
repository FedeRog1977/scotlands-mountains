import { NextRequest, NextResponse } from 'next/server.js';
import { getSanitizedUrlGaelicEnglishString } from '~/utils';

// @ts-expect-error: this is fine
import munroData from '../../../../data/mountains/munros.json'; // with { type:"json" };

export const GET = (request: NextRequest): Response => {
  try {
    const urlSegments = request.nextUrl.pathname.split('/');
    const targetId = decodeURI(urlSegments[urlSegments.length - 1] ?? '');
    const targetObject = munroData.find(
      (munro) => getSanitizedUrlGaelicEnglishString(munro.name) === targetId,
    );

    return NextResponse.json({ message: 'OK', status: 200, body: targetObject });
  } catch (error) {
    return NextResponse.json({ message: 'Error', status: 500, error });
  }
};
