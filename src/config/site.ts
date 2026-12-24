export const siteConfig = {
  name: "KISON SOFTWARE",
  shortName: "KS",
  tagline: "Building Digital Products. Shaping What's Next.",
  description:
    "KISON SOFTWARE designs and develops software, digital platforms, and technology solutions that turn ambitious ideas into meaningful products.",
  url: "https://kison.vn",
  locale: "en_US",
  contact: {
    primaryEmail: "contact@kison.vn",
    secondaryEmail: "tranvanchien24022003@gmail.com",
    phone: "0862587229",
    phoneFormatted: "+84 862 587 229",
    address: "294 Linh Nam, Hoang Mai, Hanoi, Vietnam",
    addressLocal: "294 Lĩnh Nam, Hoàng Mai, Hà Nội",
  },
  social: {
    facebook: "https://www.facebook.com/kison.vn",
    youtube: "https://www.youtube.com/@kison.official",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
