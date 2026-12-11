export type Segment = {
  title: string;
  body: string;
  image?: string;
};

export const segments: Segment[] = [
  {
    title: "Residential societies",
    body: "CHS, gated communities, apartment complexes and townships.",
    image: "/images/segment-residential-v2.jpg",
  },
  {
    title: "Commercial complexes",
    body: "Retail centres, business parks and mixed-use developments.",
    image: "/images/segment-commercial-v2.jpg",
  },
  {
    title: "Corporate offices",
    body: "Office buildings, IT parks, SEZs and business campuses.",
    image: "/images/segment-corporate-v2.jpg",
  },
  {
    title: "Healthcare facilities",
    body: "Hospitals, clinics, diagnostic centres and medical campuses.",
    image: "/images/segment-healthcare-v2.jpg",
  },
  {
    title: "Educational institutions",
    body: "Schools, colleges, universities and training centres.",
    image: "/images/segment-educational-v2.jpg",
  },
];
