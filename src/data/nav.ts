export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "For housing societies",
        href: "/services/societies",
        description: "Ongoing management for committees",
      },
      {
        label: "For developers",
        href: "/services/developers",
        description: "Pre-possession readiness and handover",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];
