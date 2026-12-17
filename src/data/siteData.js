const MAPS_DESTINATION =
  'Sri Raam Agency, 74/1C, Near DBS Bank, Bangalore Bye-Pass Road, Bagalur Circle, Hosur, Tamil Nadu 635109'

export const BRAND = {
  name: 'SRI RAAM AGENCY',
  shortName: 'SRA',
  established: 1982,
  businessType: 'Wholesale & Retail Stationery Supplier',
  tagline:
    'Supplying school, office, company stationery, paper products, and notebooks in Hosur since 1982.',
  email: 'sriraamagency7@gmail.com',
  emailHref: 'mailto:sriraamagency7@gmail.com',
  phones: [
    { display: '9443354281', href: 'tel:+919443354281' },
    { display: '8248518802', href: 'tel:+918248518802' },
  ],
  whatsappNumber: '919443354281',
  addressLines: [
    '74/1C, Near DBS Bank,',
    'Bangalore Bye-Pass Road, Bagalur Circle,',
    'Hosur – 635109, Tamil Nadu.',
  ],
  fullAddress:
    '74/1C, Near DBS Bank, Bangalore Bye-Pass Road, Bagalur Circle, Hosur – 635109, Tamil Nadu.',
  landmarkNote: 'Near DBS Bank & Bagalur Circle (Opposite Yasodha Mahal)',
  mapsQuery: MAPS_DESTINATION,
  mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    MAPS_DESTINATION
  )}`,
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    MAPS_DESTINATION
  )}`,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
    MAPS_DESTINATION
  )}&t=&z=17&ie=UTF8&iwloc=&output=embed`,
  // Replace null with '/images/your-actual-shop-photo.jpg' once a genuine store photo is added
  shopPhoto: null,
  shopPhotoAlt:
    'Sri Raam Agency stationery showroom in Hosur with shelves, notebooks, school supplies, and office stationery',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'own-notebooks', label: 'Notebooks' },
  { id: 'why-choose-us', label: 'Why Us' },
  { id: 'customers', label: 'Customers' },
  { id: 'team', label: 'Team' },
]

export const PRODUCT_CATEGORIES = [
  {
    id: 'school-stationery',
    title: 'School Stationery',
    summary:
      'Classroom essentials, geometry sets, exam boards, and daily learning supplies for students.',
    details:
      'We stock mathematical geometry boxes, graph and practical books, drawing books, pencils, sharpeners, erasers, rulers, exam pads, pencil pouches, book covers, and school labels suitable for both individual students and bulk school orders.',
    image: '/images/cat-school.jpg',
    alt: 'School stationery including coloured pencils, gel pens, erasers, rulers, and geometry sets',
    iconName: 'GraduationCap',
  },
  {
    id: 'office-stationery',
    title: 'Office Stationery',
    summary:
      'Filing systems, desk organizers, fasteners, and daily utility items for productive workplaces.',
    details:
      'Available items include box files, lever arch and stick files, staplers, punching machines, binder clips, sticky notes, desk organizers, attendance registers, voucher pads, stamp pads, adhesives, and packaging tapes for smooth day-to-day office operations.',
    image: '/images/cat-office.jpg',
    alt: 'Office stationery including lever arch files, metal stapler, binder clips, sticky notes, and desk organizers',
    iconName: 'Briefcase',
  },
  {
    id: 'company-stationery',
    title: 'Company Stationery',
    summary:
      'Commercial stationery and bulk institutional supplies tailored for offices, factories, and businesses.',
    details:
      'Designed for corporate offices and industrial establishments, covering official and cloth-lined envelopes, presentation folders, document sleeves, bill and invoice books, delivery challan books, conference pads, and customized bulk desk kits.',
    image: '/images/cat-company.jpg',
    alt: 'Company stationery featuring letterheads, business envelopes, presentation folders, and executive pens',
    iconName: 'Building2',
  },
  {
    id: 'paper-products',
    title: 'Paper Products',
    summary:
      'Copier sheets, printing papers, chart sheets, and specialty papers in multiple sizes and grades.',
    details:
      'Includes A4, A3, and legal copier paper reams, ruled and unruled assignment sheets, pastel colour papers, chart papers, card sheets, carbon papers, thermal billing rolls, and project drawing sheets in retail packs or wholesale bundles.',
    image: '/images/cat-paper.jpg',
    alt: 'Paper products featuring white A4 copier paper reams and assorted pastel colour sheets',
    iconName: 'FileSpreadsheet',
  },
  {
    id: 'notebooks',
    title: 'Notebooks',
    summary:
      'Long-size books, bound registers, spiral pads, and our own-brand notebook range in multiple rulings.',
    details:
      'Offered in single-ruled, four-ruled, unruled, and square-grid formats across king-size, long-size, spiral-bound, and hardcover registers, including account ledgers, practical observation books, and Sri Raam Agency own-brand notebooks.',
    image: '/images/cat-notebooks.jpg',
    alt: 'Assorted bound notebooks, spiral notebooks, and long-size registers',
    iconName: 'BookOpenText',
  },
  {
    id: 'writing-instruments',
    title: 'Writing Instruments',
    summary:
      'Smooth-writing pens, markers, highlighters, and pencils stocked in retail packs and wholesale boxes.',
    details:
      'Covers everyday ballpoint, gel, and rollerball pens in blue, black, and red inks, along with permanent and whiteboard markers, fluorescent highlighters, fineliners, wooden and mechanical pencils, lead refills, and correction pens.',
    image: '/images/cat-writing.jpg',
    alt: 'Writing instruments including blue and black gel pens, metallic rollerball pen, permanent markers, yellow highlighters, and wooden pencils',
    iconName: 'PenTool',
  },
  {
    id: 'art-craft',
    title: 'Art and Craft Supplies',
    summary:
      'Colouring mediums, craft boards, and creative materials for school projects and hobby work.',
    details:
      'Stocked with colour pencils, wax crayons, oil pastels, watercolour cakes, poster colours, paint brushes, origami and glitter sheets, foam boards, craft scissors, glue sticks, sketch books, and modelling clay for classroom and studio projects.',
    image: '/images/cat-art-craft.jpg',
    alt: 'Art and craft supplies including coloured pencils, wax crayons, watercolour palette, brushes, origami sheets, glue stick, and scissors',
    iconName: 'Palette',
  },
  {
    id: 'other-stationery',
    title: 'Other Stationery Products',
    summary:
      'Everyday accessories, boards, calculators, and utility stationery for schools, shops, and offices.',
    details:
      'Includes classroom and office whiteboards, pin boards, dusters, desk calculators, ID card holders and lanyards, cash boxes, numbering machines, rubber bands, packing twine, and seasonal utility stationery.',
    image: '/images/cat-other.jpg',
    alt: 'Everyday utility stationery including desk calculator, whiteboard with marker and duster, ID card holder with lanyard, kraft tape, and rubber bands',
    iconName: 'PackageCheck',
  },
]

// Extensible Own-Brand Notebook Collection — update brand names, images, and specifications with actual company details
export const OWN_NOTEBOOK_COLLECTION = [
  {
    id: 'own-notebook-series-1',
    slotLabel: 'Own-Brand Notebook 01',
    brandName: '[Brand Name — To Be Updated]',
    seriesTitle: 'School & Long-Size Notebook Series',
    image: null, // Replace null with e.g. '/images/own-notebook-1.jpg'
    alt: 'Sri Raam Agency own-brand school and long-size notebook product photograph',
    description:
      'Editable placeholder for Sri Raam Agency’s own-brand student notebook range. Replace with official product summary, cover design notes, and paper quality details.',
    varieties: [
      'Single Line (Editable)',
      'Four Line (Editable)',
      'Unruled / Drawing (Editable)',
      'Square / Maths Grid (Editable)',
    ],
    specs: [
      { label: 'Available Sizes', value: '[Update sizes, e.g. King / Long Size]' },
      { label: 'Page Counts', value: '[Update page counts]' },
      { label: 'Binding Style', value: '[Update binding type]' },
      { label: 'Supply Format', value: 'Wholesale Bundles & Retail' },
    ],
  },
  {
    id: 'own-notebook-series-2',
    slotLabel: 'Own-Brand Notebook 02',
    brandName: '[Brand Name — To Be Updated]',
    seriesTitle: 'Hardcover Registers & Account Books',
    image: null, // Replace null with e.g. '/images/own-notebook-2.jpg'
    alt: 'Sri Raam Agency own-brand hardcover registers and ledger books photograph',
    description:
      'Editable placeholder for Sri Raam Agency’s own-brand bound registers and commercial record books. Add actual brand title, ruling layouts, and stock details.',
    varieties: [
      'Ruled Register (Editable)',
      'Attendance / Record Book (Editable)',
      'Numbered Ledger (Editable)',
    ],
    specs: [
      { label: 'Available Sizes', value: '[Update register dimensions]' },
      { label: 'Page Counts', value: '[Update quire / page options]' },
      { label: 'Binding Style', value: '[Update hardcover / stitched]' },
      { label: 'Supply Format', value: 'Bulk Institutional & Retail' },
    ],
  },
  {
    id: 'own-notebook-series-3',
    slotLabel: 'Own-Brand Notebook 03',
    brandName: '[Brand Name — To Be Updated]',
    seriesTitle: 'Spiral & Office Writing Pads',
    image: null, // Replace null with e.g. '/images/own-notebook-3.jpg'
    alt: 'Sri Raam Agency own-brand spiral notebooks and office writing pads photograph',
    description:
      'Editable placeholder for Sri Raam Agency’s own-brand spiral notebooks and corporate writing pads. Add verified specifications and customization options.',
    varieties: [
      'Spiral Notebook (Editable)',
      'Conference Pad (Editable)',
      'Top-Bound Notepad (Editable)',
    ],
    specs: [
      { label: 'Available Sizes', value: '[Update A4 / A5 / Pocket sizes]' },
      { label: 'Page Counts', value: '[Update sheet counts]' },
      { label: 'Binding Style', value: '[Update wiro / glued pad]' },
      { label: 'Supply Format', value: 'Corporate Orders & Retail' },
    ],
  },
]

export const CUSTOMER_SEGMENTS = [
  {
    id: 'schools',
    title: 'Schools & Educational Institutions',
    badge: 'Academic Supply',
    description:
      'Consistent supply of notebooks, writing kits, chart sheets, and classroom stationery for schools, colleges, and coaching centres.',
    image: '/images/cat-school.jpg',
    alt: 'School stationery supplies including coloured pencils, geometry box, rulers, and pens',
    iconName: 'GraduationCap',
  },
  {
    id: 'corporate',
    title: 'Corporate Offices & Businesses',
    badge: 'Company Solutions',
    description:
      'Dependable stationery replenishment for offices and industrial firms, covering files, copier paper, envelopes, and customized company stationery.',
    image: '/images/cat-company.jpg',
    alt: 'Corporate and company stationery including folders, letterheads, envelopes, and desk pens',
    iconName: 'Building2',
  },
  {
    id: 'retail',
    title: 'Individual & Walk-In Customers',
    badge: 'Retail Counter',
    description:
      'Welcoming retail service for students, parents, artists, and working professionals seeking everyday stationery in single units or small packs.',
    image: '/images/cat-office.jpg',
    alt: 'Everyday stationery desk essentials including clips, sticky notes, stapler, and pens',
    iconName: 'ShoppingBag',
  },
  {
    id: 'wholesale',
    title: 'Wholesale & Bulk Buyers',
    badge: 'Volume Supply',
    description:
      'Reliable bulk stock availability and competitive wholesale pricing for sub-dealers, stationery shops, and large institutional buyers.',
    image: '/images/cat-paper.jpg',
    alt: 'Bulk stacks of white copier paper reams and coloured paper bundles for wholesale buyers',
    iconName: 'Boxes',
  },
]

// Editable Team Members array — add actual employee photographs, names, designations, and short bios
export const TEAM_MEMBERS = [
  {
    id: 'team-01',
    slotLabel: 'Leadership / Management',
    name: '[Team Member Name]',
    designation: '[Designation — e.g. Proprietor / Managing Partner]',
    description:
      'Editable profile placeholder. Add a brief introduction covering experience in stationery supply and customer relations at Sri Raam Agency.',
    photo: null, // Replace null with '/images/team-1.jpg'
  },
  {
    id: 'team-02',
    slotLabel: 'Wholesale & Institutional Sales',
    name: '[Team Member Name]',
    designation: '[Designation — e.g. Wholesale & Corporate Coordinator]',
    description:
      'Editable profile placeholder. Add details about handling bulk school orders, corporate accounts, and customized company stationery requests.',
    photo: null, // Replace null with '/images/team-2.jpg'
  },
  {
    id: 'team-03',
    slotLabel: 'Retail Counter & Inventory',
    name: '[Team Member Name]',
    designation: '[Designation — e.g. Store Operations & Customer Support]',
    description:
      'Editable profile placeholder. Add details about assisting walk-in shoppers and managing daily product availability.',
    photo: null, // Replace null with '/images/team-3.jpg'
  },
]

export function getWhatsAppUrl(message) {
  const defaultMsg =
    'Hello SRI RAAM AGENCY, I would like to enquire about your stationery supplies.'
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`
}
