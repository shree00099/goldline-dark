/**
 * Product categories (Concept 02 groups the old site's eight sections into six).
 * Order here is the order used in navigation and the catalogue.
 *
 * `visual` is a transparent cut-out cropped from the original goldline.in banners. It sits
 * directly on the dark background. Categories without a suitable original image are
 * presented typographically: no stock or unrelated imagery.
 */
export const categories = [
  {
    slug: 'computers-laptops',
    name: 'Computers & Laptops',
    short: 'Computers',
    summary: 'Business notebooks and all-in-one desktops.',
    intro:
      'Notebooks and all-in-one desktops for offices of every size, from a single workstation to a full team rollout, from HP, Dell and Lenovo.',
    brands: ['HP', 'Dell', 'Lenovo'],
    visual: { src: '/images/crops/laptops.webp', width: 899, height: 356, alt: 'Two silver laptops, one open and one angled behind it' },
  },
  {
    slug: 'printing',
    name: 'Printing Solutions',
    short: 'Printing',
    summary: 'Inkjet, ink-tank and laser printers, plus original ink and toner.',
    intro:
      'Inkjet, ink-tank and laser printers, from compact single-function models to multifunction devices that print, copy, scan and fax, together with the original ink and toner that keeps them running. Never compatibles or refills.',
    brands: ['HP', 'Samsung', 'Canon', 'Brother', 'Epson', 'Ricoh'],
    visual: { src: '/images/crops/canon-pixma.webp', width: 412, height: 278, alt: 'Red Canon PIXMA inkjet all-in-one printer printing a photograph' },
  },
  {
    slug: 'storage',
    name: 'Storage & Data',
    short: 'Storage',
    summary: 'Hard drives, SSDs, pen drives and memory cards.',
    intro:
      'Internal and portable hard drives, solid-state and hybrid drives, USB pen drives and microSD cards for backup, expansion and everyday data transfer.',
    brands: ['Seagate', 'SanDisk', 'Samsung', 'Sony', 'HP'],
    visual: { src: '/images/crops/seagate-portable.webp', width: 210, height: 171, alt: 'Seagate portable hard drives in red, white, black and blue' },
  },
  {
    slug: 'mobile-tablets',
    name: 'Mobile & Tablets',
    short: 'Mobile',
    summary: 'Smartphones, tablets and feature phones.',
    intro:
      'Apple iPhone and iPad, Samsung Galaxy smartphones, Galaxy Note and Galaxy Tab devices, Lenovo tablets, and dependable feature phones for staff who need calling without the complexity.',
    brands: ['Apple', 'Samsung', 'Lenovo'],
    visual: { src: '/images/crops/galaxy-note-edge.webp', width: 420, height: 266, alt: 'Samsung Galaxy Note smartphone with its stylus' },
  },
  {
    slug: 'accessories-peripherals',
    name: 'Accessories & Peripherals',
    short: 'Accessories',
    summary: 'Targus laptop bags, laptop and desktop accessories.',
    intro:
      'Targus laptop cases, messengers and backpacks for people who carry their computers between office, home and client sites, plus the laptop and desktop accessories that complete a workstation.',
    brands: ['Targus'],
    visual: { src: '/images/crops/targus-bags.webp', width: 774, height: 243, alt: 'Four Targus laptop backpacks and cases' },
  },
  {
    slug: 'business-technology',
    name: 'Business Technology',
    short: 'Business',
    summary: 'Microsoft licences, copier and specialty paper.',
    intro:
      'The essentials behind every office: genuine Microsoft Windows and operating-system licences, and copier, inkjet and specialty paper.',
    brands: ['Microsoft'],
    visual: null,
  },
]

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
