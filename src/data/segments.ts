export type Segment = {
  title: string;
  body: string;
  image?: string;
};

export const segments: Segment[] = [
  {
    title: "Residential societies",
    body: "CHS, gated communities, apartment complexes and townships.",
    image: "/images/segment-residential.jpg",
  },
  {
    title: "Commercial complexes",
    body: "Retail centres, business parks and mixed-use developments.",
    image: "/images/segment-commercial.jpg",
  },
  {
    title: "Corporate offices",
    body: "Office buildings, IT parks, SEZs and business campuses.",
    image: "/images/segment-corporate.jpg",
  },
  {
    title: "Healthcare facilities",
    body: "Hospitals, clinics, diagnostic centres and medical campuses.",
    image: "/images/segment-healthcare.jpg",
  },
  {
    title: "Educational institutions",
    body: "Schools, colleges, universities and training centres.",
    image: "/images/segment-educational.jpg",
  },
];
