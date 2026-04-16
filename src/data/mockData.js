// ─── Mock Data ────────────────────────────────────────────────────────────────
// All static content for the Don Papa digital menu.
// Replace / extend this array to add or remove products without touching components.

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'starters', label: 'Starters' },
  { id: 'mains', label: 'Mains' },
  { id: 'tapas', label: 'Tapas' },
  { id: 'libations', label: 'Libations' },
];

export const priceFilters = ['$', '$$', '$$$'];

export const products = [
  {
    id: 1,
    title: 'Smoked Wagyu Tartare',
    price: 34,
    description:
      'Hand-cut A5 wagyu, smoked oak essence, truffle emulsion, and gold leaf finish. Served with charcoal crostini.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCgRzkZeSbsLNKT-sN7K5S9TKzQPIFCZQ7m3pKg66i6fVrFfREMBXGZuNOb9Hv7VU2qaWaFPn3F_PpRkg5e-7AD6_uVt6HPevimB1SU9Q_kGT_ZIyW326fixYHbYDRYCZCk4Ig1SQhcTH6vo1w6VTLF4ixYA_RsAh27Vu6oJyqU_iCJtwqtPWD7CpvIefQhh3aoDiQy3QJu0thsMPgmYUiEc9wrbjB-W3ac4gQMb12iPNdB9ZpsoX1pXoWFQNw63Vjd1Hks9btFe6SU',
    imageAlt: 'Close-up of a premium smoked wagyu beef steak',
    badge: 'Special',
    category: 'starters',
    priceLevel: '$$$',
    carouselTotal: 3,
    carouselCurrent: 1,
  },
  {
    id: 2,
    title: 'Midnight Negroni',
    price: 18,
    description:
      'Small-batch gin, house-made bitter vermouth, infused with roasted cacao nibs and cherry wood smoke.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsq9N-6kKUYF0mPladhgYY5uzHvSBhnENJ3pWENMuOsWJ5h52_OY5SzZTOICA2cPCumnN6TFdbo8sxfK1kGKkGtRDAnOO8D2Rdu4OFkljMtJEs859fE8220Xh1vvckRnqU1hcWR0-XzDjI345vxqqcPkljiDUbS33JyNJaKr_VOUcFA0MUqNiU_D9jhzO8WzwWNYyxxabQDp4SWHthmbVmlCOEUnN0kYGTj2OzT-_nGPZVEtlGvlOxlK3wDXYH_l3dgM35aZT_G7pG9s',
    imageAlt: 'Sophisticated dark red cocktail',
    badge: null,
    category: 'libations',
    priceLevel: '$$',
    carouselTotal: 3,
    carouselCurrent: 2,
  },
  {
    id: 3,
    title: 'Obsidian Octopus',
    price: 28,
    description:
      'Spanish octopus, squid ink risotto base, saffron foam, and dehydrated olive dust.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDoclN_d7lGpZck8y9idPIYCXE9jAlx2U_whc2ihe8NZJaHEsyS5IUVvT541wkucgxzC6yA4tFFNJpSBgQc2GhNsacmCD0j7sUtHsqcd-1LRrm8MAlMXW_M0-h-vQRs0n_3mQgOBJ7_OrLghocePP7nXyx1Wm6xiJi2PjlF4vu_JQO9hnej8fPeYKijG93FqJb3dyWSLTu8BQInxiXE1cM3myS9m9swEtfDoFPEhh-fYJiAigUIwglwV7qGKH2rER_QQ58KvqQIrA_N',
    imageAlt: 'Thinly sliced grilled octopus',
    badge: null,
    category: 'mains',
    priceLevel: '$$$',
    carouselTotal: 3,
    carouselCurrent: 3,
  },
  {
    id: 4,
    title: 'The Don Sphere',
    price: 16,
    description:
      '70% dark chocolate dome, Don Papa rum-infused center, edible charcoal, and warm spiced ganache.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYp1yE3e6WTzEL2LuOSdMHh-zNSb3CCMiXYbKbuA6tIP9-WdhCWvU4no4S9iPpx-MdcoVRaXxpsR-hu0uWppgjeS6FClt6WR3YGiyShpdtRDSeWEj6-ANMH6QlROCTONh0-ml97ub8GWlv9MDdH9B_PQaf0l2Ay4cXPbl7eQJJ0FOyFt1OHiRDSpT_2LbqPPMdsfftYna37oohsWg8OBZLmChYxQDU1pxj8QbNaDIVph_cX1Lgg6j0iGEReVG-XxVvi8Q5WaHkd_os',
    imageAlt: 'Elegant dark chocolate sphere',
    badge: null,
    category: 'tapas',
    priceLevel: '$',
    carouselTotal: 3,
    carouselCurrent: 1,
  },
];
