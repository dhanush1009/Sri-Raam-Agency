export const BRAND = {
  name: 'SRI RAAM AGENCY',
  established: 1982,
  businessType: 'Wholesale and Retail Stationery Supplier',
  tagline: 'Your One-Stop Wholesale and Retail Stationery Destination.',
  phones: [
    { display: '9443354281', href: 'tel:+919443354281' },
    { display: '8248518802', href: 'tel:+918248518802' },
  ],
  whatsappNumber: '919443354281',
  addressLines: [
    '74/1C, Near DBS Bank,',
    'Bangalore Bye-Pass Road,',
    'Hosur – 635109.',
  ],
  fullAddress: '74/1C, Near DBS Bank, Bangalore Bye-Pass Road, Hosur – 635109.',
  mapsQuery: '74/1C, Near DBS Bank, Bangalore Bye-Pass Road, Hosur 635109',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=74%2F1C%2C+Near+DBS+Bank%2C+Bangalore+Bye-Pass+Road%2C+Hosur+635109',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=74%2F1C%2C+Near+DBS+Bank%2C+Bangalore+Bye-Pass+Road%2C+Hosur+635109',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=74%2F1C%2C+Near+DBS+Bank%2C+Bangalore+Bye-Pass+Road%2C+Hosur+635109&t=&z=16&ie=UTF8&iwloc=&output=embed',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'customers', label: 'Customers' },
  { id: 'team', label: 'Our Team' },
  { id: 'contact', label: 'Contact' },
]

export const PRODUCT_CATEGORIES = [
  {
    id: 'school-stationery',
    title: 'School Stationery',
    description:
      'Everything students need for learning, writing and creativity.',
    image: '/images/cat-school.jpg',
    alt: 'School stationery including pencils, pens, erasers, rulers, and geometry boxes',
  },
  {
    id: 'company-stationery',
    title: 'Company Stationery',
    description:
      'Professional stationery supplies for companies and businesses.',
    image: '/images/cat-company.jpg',
    alt: 'Company stationery including letterheads, envelopes, folders, and business supplies',
  },
  {
    id: 'office-stationery',
    title: 'Office Stationery',
    description:
      'Essential products to keep every workplace organized and productive.',
    image: '/images/cat-office.jpg',
    alt: 'Office stationery including files, staplers, paper clips, pens, and desk organizers',
  },
  {
    id: 'paper-products',
    title: 'Paper Products',
    description:
      'A wide range of paper products for everyday business and personal use.',
    image: '/images/cat-paper.jpg',
    alt: 'Paper products including paper bundles, A4 sheets, color papers, and printing paper',
  },
  {
    id: 'notebooks',
    title: 'Notebooks',
    description:
      'Notebooks and writing pads in a variety of styles and sizes.',
    image: '/images/cat-notebooks.jpg',
    alt: 'Notebook varieties including hardcover notebooks, registers, and writing pads',
  },
]

export function getWhatsAppUrl(message) {
  const defaultMsg =
    'Hello SRI RAAM AGENCY, I would like to enquire about your stationery supplies.'
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`
}
