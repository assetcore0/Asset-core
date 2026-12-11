/**
 * Client logos shown on the home page. The strip stays hidden while this list is empty.
 * To add one: put the file in public/clients/ (SVG or PNG, ideally on transparent background)
 * and add a line below. Only add logos the client has given permission to show.
 */
export type Client = { name: string; logo: string; width: number; height: number };

export const clients: Client[] = [
  // { name: "Example Heights CHS", logo: "/clients/example-heights.svg", width: 240, height: 96 },
];
