export type ClientLogo = {
  name: string;
  src: string;
};

/** Real client logos only. An empty list hides the strip in production. */
export const clients: ClientLogo[] = [];
