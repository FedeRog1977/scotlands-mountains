import { NextResponse } from 'next/server.js';

// @ts-expect-error: this is fine
import munroData from '../../../../data/mountains/munros.json'; // with { type:"json" };

export const GET = (): Response => {
  try {
    return NextResponse.json({ message: 'OK', status: 200, body: munroData });
  } catch (error) {
    return NextResponse.json({ message: 'Error', status: 500, error });
  }
};
