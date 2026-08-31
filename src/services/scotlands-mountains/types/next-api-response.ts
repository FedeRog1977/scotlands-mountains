export type NextApiResponse = {
  message: string;
  status: number;
  body: object | object[] | string | number;
};
