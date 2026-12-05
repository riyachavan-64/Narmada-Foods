import { ProductGroup } from '../types';

export const productGroups: ProductGroup[] = [
  {
    id: 'fruit-pulps',
    name: 'Fruit Pulps & Purees (IQF / Aseptic)',
    slug: 'fruit-pulps',
    tagline: 'Pure, single-origin fruit pulps preserving authentic aroma, color, and natural viscosity.',
    description: 'Processed from carefully selected, tree-ripened fruits using state-of-the-art thermal processing and flash-freezing technology. Ideal for commercial dairy, beverage manufacturing, pastry fillings, and gourmet food operations.',
    image: '/images/categories/fruit-pulps.jpg',
    highlightFeatures: [
      'No artificial colors, preservatives, or added syrups',
      'Available in aseptic bag-in-box and IQF frozen formats',
      'Consistent Brix and viscosity across production batches',
      'Full cold-chain integrity maintained at -18°C'
    ]
  },
  {
    id: 'fruit-slices',
    name: 'Fruit Slices & Cut Fruits',
    slug: 'fruit-slices',
    tagline: 'Uniformly sliced and diced fresh-frozen fruits ready for culinary processing.',
    description: 'Precision-cut fruit slices, dices, and titbits frozen individually through cryogenic IQF tunnels to lock in cellular moisture, natural crispness, and vibrant hue without clumping.',
    image: '/images/categories/fruit-slices.jpg',
    highlightFeatures: [
      '100% free-flowing IQF pieces for precise commercial dosing',
      'Standardized slice thickness and dice specifications',
      'Zero prep work, zero wastage, 100% usable fruit yield',
      'Rigorous optical and manual inspection sorting'
    ]
  },
  {
    id: 'berries-cherries',
    name: 'Berries & Cherries',
    slug: 'berries-cherries',
    tagline: 'Premium wild and farm-harvested berries frozen at peak seasonal maturity.',
    description: 'Sourced from dedicated orchards and cold-climate cultivation belts, our berry collection is gently hand-picked and quickly frozen to preserve their antioxidant rich profile, tender skins, and delicate sweetness.',
    image: '/images/categories/berries-cherries.jpg',
    highlightFeatures: [
      'Grade-A whole berry selection with minimal breakage',
      'High natural anthocyanin and antioxidant content',
      'Suitable for premium ice-cream ripple, fruit preparations, and bakery toppings',
      'Strict microbiological quality assurance protocols'
    ]
  },
  {
    id: 'whole-fruits',
    name: 'Whole Fruits',
    slug: 'whole-fruits',
    tagline: 'Selected whole fruit varieties frozen in pristine, harvest-fresh condition.',
    description: 'Whole-grade IQF fruits designed for industrial processing, luxury confectionery garnishing, and bulk commercial packing. Retains structural integrity and natural juices without added liquid.',
    image: '/images/categories/whole-fruits.jpg',
    highlightFeatures: [
      'Individually quick frozen to eliminate fruit bruising',
      'Even size grading and sorting',
      'Extended 24-month frozen shelf stability',
      'Bulk industrial carton packaging with food-grade liner'
    ]
  },
  {
    id: 'fruit-powders',
    name: 'Fruit Powders',
    slug: 'fruit-powders',
    tagline: '100% natural dehydrated fruit powders with vibrant flavor and solubility.',
    description: 'Dehydrated via gentle spray-drying and vacuum processing to protect heat-sensitive vitamins and pure aroma. Provides instant natural flavor and color to dry beverage blends, seasonings, and health supplements.',
    image: '/images/categories/fruit-powders.jpg',
    highlightFeatures: [
      'Instant dispersibility in cold and warm aqueous matrices',
      'Zero synthetic carrier additives or artificial masking agents',
      'Ambient storage capability with moisture-barrier liners',
      'Ideal for clean-label formulation and functional food'
    ]
  }
];

export const getProductGroupBySlug = (slug: string): ProductGroup | undefined => {
  return productGroups.find((group) => group.slug === slug);
};
