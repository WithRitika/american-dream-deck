// src/utils/data.js
// All content lives here — separated from the UI.
// If copy changes, you touch ONE file, not every component.

export const NAV_SECTIONS = [
  { id: 'hero',        label: 'Intro'       },
  { id: 'why',         label: 'Why AD'      },
  { id: 'retail',      label: 'Retail'      },
  { id: 'dining',      label: 'Dining'      },
  { id: 'luxury',      label: 'Luxury'      },
  { id: 'attractions', label: 'Attractions' },
  { id: 'events',      label: 'Events'      },
  { id: 'sponsorship', label: 'Sponsorship' },
  { id: 'contact',     label: 'Contact'     },
];

// numericValue is a NUMBER so the counter can animate it
export const WHY_STATS = [
  { numericValue: 40,  suffix: 'M+', label: 'Annual Visitors',  desc: 'More than Disneyland and the Grand Canyon combined.' },
  { numericValue: 3,   suffix: 'M',  label: 'Square Feet',      desc: 'Largest mall in the United States by leasable area.' },
  { numericValue: 500, suffix: '+',  label: 'Retail Stores',    desc: 'From luxury flagships to pop-up concepts.' },
  { numericValue: 16,  suffix: 'M',  label: 'NYC Metro Reach',  desc: 'Direct access to the world\'s wealthiest consumer market.' },
  { numericValue: 5,   suffix: 'B',  label: 'USD Investment',   desc: 'The most expensive mall ever built.' },
  { numericValue: 365, suffix: '',   label: 'Days / Year Open', desc: 'Year-round attractions keep foot traffic consistent.' },
];

export const RETAIL_ZONES = [
  {
    id: 'luxury',
    name: 'Luxury Avenue',
    tag: 'Luxury Flagship',
    desc: 'Hermès, Saks Fifth Avenue, Dolce & Gabbana. The only dedicated luxury corridor in the NYC metro outside Manhattan.',
    anchor: 'Saks Fifth Avenue',
    sqft: '180,000 sq ft',
  },
  {
    id: 'galleria',
    name: 'The Grand Galleria',
    tag: 'Premium Retail',
    desc: 'Five levels of retail anchored by premium brands and the country\'s most-visited fashion destinations.',
    anchor: 'Zara · H&M · Uniqlo',
    sqft: '650,000 sq ft',
  },
  {
    id: 'popup',
    name: 'Pop-Up District',
    tag: 'Short-Term Leasing',
    desc: 'Rotating short-term concepts and brand activations. Fully configurable. Built for experimentation.',
    anchor: 'Flexible Format',
    sqft: '40,000 sq ft',
  },
];

export const RESTAURANTS = [
  { name: 'Don Angie',        cuisine: 'Italian Contemporary', michelin: true  },
  { name: 'Bobby Flay Steak', cuisine: 'Premium Steakhouse',   michelin: false },
  { name: 'Sugar Factory',    cuisine: 'American Brasserie',   michelin: false },
  { name: 'Catch',            cuisine: 'Seafood & Sushi',       michelin: false },
  { name: 'Lavo Italian',     cuisine: 'Modern Italian',        michelin: false },
];

export const LUXURY_BRANDS = [
  'Hermès', 'Dolce & Gabbana', 'Saks Fifth Avenue',
  'Hugo Boss', 'Versace', 'Fendi', 'MCM', 'Montblanc',
];

export const ATTRACTIONS = [
  {
    id: 'nickelodeon',
    name: 'Nickelodeon Universe',
    category: 'Indoor Theme Park',
    icon: '🎢',
    desc: 'The largest indoor theme park in the Western Hemisphere. 8 acres, 35+ rides.',
    stats: [{ label: 'Acres', value: '8' }, { label: 'Rides', value: '35+' }, { label: 'Visitors/yr', value: '4M+' }],
  },
  {
    id: 'waterpark',
    name: 'DreamWorks Water Park',
    category: 'Indoor Water Park',
    icon: '🌊',
    desc: 'North America\'s largest indoor water park. Open 365 days a year.',
    stats: [{ label: 'Sq Ft', value: '532K' }, { label: 'Slides', value: '40+' }, { label: 'Days Open', value: '365' }],
  },
  {
    id: 'sealife',
    name: 'SEA LIFE Aquarium',
    category: 'Aquarium',
    icon: '🦈',
    desc: '3,000+ sea creatures. A family anchor that extends dwell time and repeat visits.',
    stats: [{ label: 'Creatures', value: '3K+' }, { label: 'Tanks', value: '35' }, { label: 'Sq Ft', value: '25K' }],
  },
  {
    id: 'bigsnow',
    name: 'Big SNOW',
    category: 'Indoor Ski Resort',
    icon: '⛷️',
    desc: 'America\'s only real indoor ski resort. Open rain or shine, every day of the year.',
    stats: [{ label: 'Runs', value: '4' }, { label: 'Sq Ft', value: '180K' }, { label: 'Days Open', value: '365' }],
  },
];

export const EVENTS = [
  {
    id: 'concerts',
    name: 'Concerts & Performances',
    icon: '🎵',
    capacity: '2,200',
    desc: 'Performing Arts Center fully rigged and broadcast-ready. From intimate sets to full productions.',
    venues: ['Performing Arts Center — 2,200 seats', 'Grand Court Stage', 'Outdoor Amphitheater'],
    recent: ['Post Malone Fan Experience', 'BTS Pop-Up', 'Grammy Week'],
  },
  {
    id: 'activations',
    name: 'Brand Activations',
    icon: '⚡',
    capacity: '50,000',
    desc: 'Turn American Dream into your brand\'s stage. Millions of eyeballs on every activation.',
    venues: ['Grand Atrium — floors 1–3', 'Pop-Up District', 'Custom Build-Outs'],
    recent: ['Nike Air Max Day', 'Samsung Galaxy Launch', 'Netflix Experience'],
  },
  {
    id: 'corporate',
    name: 'Corporate Events',
    icon: '🏛️',
    capacity: '5,000',
    desc: 'Convention space with a destination built in. Attendees get 40 acres of entertainment after hours.',
    venues: ['Exposition Center — 50,000 sq ft', 'Private Dining Suites', 'Conference Rooms'],
    recent: ['Fortune 500 Summit', 'Tech Investor Conference', 'Fashion Industry Forum'],
  },
  {
    id: 'launches',
    name: 'Product Launches',
    icon: '🚀',
    capacity: '10,000',
    desc: 'An audience already primed for something new. Scale, elegance, and maximum impact.',
    venues: ['White Box Spaces', 'Luxury Wing Atrium', 'Interactive Zones'],
    recent: ['Lamborghini Urus Reveal', 'Fragrance Debut', 'Gaming Console Launch'],
  },
];

export const SPONSORSHIP_TIERS = [
  {
    label: 'Tier I',
    name: 'Founding Partner',
    price: 'Custom',
    featured: true,
    features: [
      'Naming rights to a key venue',
      'Permanent branding throughout property',
      'Dedicated activation space 10,000+ sq ft',
      '365-day marketing channel presence',
      'Priority booking for all 200+ events',
      'Custom audience insights dashboard',
    ],
  },
  {
    label: 'Tier II',
    name: 'Premier Partner',
    price: 'From $2M / year',
    featured: false,
    features: [
      'Category exclusivity in your sector',
      'Digital signage across 3 zones',
      'Seasonal activation rights — 4× / year',
      'Social media integration',
      'Quarterly analytics reports',
    ],
  },
  {
    label: 'Tier III',
    name: 'Activation Partner',
    price: 'From $500K / year',
    featured: false,
    features: [
      'Seasonal pop-up activation space',
      'Targeted display in 1 zone',
      'Event co-sponsorship — 2× / year',
      'Social media package',
    ],
  },
];

export const CONTACT_PATHS = [
  { id: 'tenant',  label: 'Retail Tenant',  icon: '🏪', cta: 'Start Leasing Inquiry', email: 'leasing@americandream.com',  desc: 'Spaces from 500 to 50,000+ sq ft across Luxury, Galleria, and Pop-Up zones.' },
  { id: 'sponsor', label: 'Brand Sponsor',  icon: '⚡', cta: 'Explore Sponsorship',   email: 'partners@americandream.com', desc: 'Connect your brand to 40M+ annual visitors. Custom packages built around your goals.' },
  { id: 'event',   label: 'Event Partner',  icon: '🎭', cta: 'Book a Venue',          email: 'events@americandream.com',   desc: 'From 500 to 50,000 guests. Our team responds within 24 hours.' },
];