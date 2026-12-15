/**
 * Client logos shown on the home page. The strip stays hidden while this list is empty.
 * Assets live in public/clients/ (extracted from the company presentation decks).
 */
export type Client = {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** Square/vertical lockups get slightly more height budget so visual weight matches wide wordmarks. */
  tall?: boolean;
  /** Badges with a solid brand backdrop get rounded corners to sit cleanly inside cream cards. */
  framed?: boolean;
};

export const clients: Client[] = [
  {
    name: "Kumar Properties",
    logo: "/clients/kumar-properties.png",
    width: 672,
    height: 173,
  },
  {
    name: "Millers – The Luxury Club",
    logo: "/clients/millers.png",
    width: 856,
    height: 225,
    framed: true,
  },
  {
    name: "OnePlus",
    logo: "/clients/oneplus.png",
    width: 1131,
    height: 276,
  },
  {
    name: "Raichandani",
    logo: "/clients/raichandani.png",
    width: 316,
    height: 286,
    tall: true,
  },
  {
    name: "VTP Realty",
    logo: "/clients/vtp-realty.png",
    width: 160,
    height: 165,
    tall: true,
  },
  {
    name: "SOCIAL",
    logo: "/clients/social.png",
    width: 400,
    height: 123,
    framed: true,
  },
];
