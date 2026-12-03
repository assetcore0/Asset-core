export type Segment = {
  title: string;
  body: string;
  /** Tailwind grid span for the bento layout. */
  span: string;
  image?: string;
};

export const segments: Segment[] = [
  {
    title: "Residential societies",
    body: "CHS, gated communities, apartment complexes and townships.",
    span: "md:col-span-4",
    image: "/images/segment-residential.jpg",
  },
  {
    title: "Commercial complexes",
    body: "Retail centres, business parks and mixed-use developments.",
    span: "md:col-span-2",
    image: "/images/segment-commercial.jpg",
  },
  {
    title: "Corporate offices",
    body: "Office buildings, IT parks, SEZs and business campuses.",
    span: "md:col-span-2",
    image: "/images/segment-corporate.jpg",
  },
  {
    title: "Healthcare facilities",
    body: "Hospitals, clinics, diagnostic centres and medical campuses.",
    span: "md:col-span-2",
    image: "/images/segment-healthcare.jpg",
  },
  {
    title: "Educational institutions",
    body: "Schools, colleges, universities and training centres.",
    span: "md:col-span-2",
  },
];
