import { Product } from '../types';

export const products: Product[] = [
  // --- FRUIT PULPS ---

  {
    id: 'sitafal-premium',
    name: 'Sitafal Pulp (Custard Apple)',
    slug: 'sitafal-premium',
    groupSlug: 'fruit-pulps',
    botanicalName: 'Annona squamosa L.',
    brix: '26° – 30° Brix (High Reserve Natural)',
    ph: '5.0 – 5.5',
    packaging: '1kg pouch / 5kg pail / 10kg industrial canister',
    shelfLife: '24 months frozen at -18°C',
    storageCondition: 'Store at -18°C or below',
    origin: 'Selected Western Ghats Orchards, India',
    description: 'Our top-tier Sitafal formulation, sourced exclusively from prime late-harvest orchards with heightened natural sugar condensation and thick fibrous grain. Perfect for high-end dessert creators and luxury dairy operations.',
    keyFeatures: [
      'Extra-thick natural fruit body with pronounced grain texture',
      'Higher natural sugar concentration without artificial sweetening',
      'Stringent microbial screening and double-pass visual grading',
      'Preferred by luxury hotel chains and high-volume dairy plants'
    ],
    applications: [
      'Super-premium ice creams and gourmet gelatos',
      'Signature pastry creams and layered cakes',
      'Gourmet yogurt blends and milkshakes',
      'Frozen fruit bars and artisanal kulfis'
    ],
    image: '/images/products/pulps/sitafal-pulp.png',
    isFeatured: true
  },
  {
    id: 'alphonso-mango-pulp',
    name: 'Alphonso Mango Pulp',
    slug: 'alphonso-mango-pulp',
    groupSlug: 'fruit-pulps',
    botanicalName: 'Mangifera indica (Alphonso)',
    brix: 'Min. 16° – 18° Brix (Natural) / Sweetened on request',
    ph: '3.6 – 4.2',
    packaging: '850g / 3.1kg Aseptic OTS cans / 20kg bag-in-box / 215kg Aseptic Drums',
    shelfLife: '24 months at ambient (Aseptic) or 24 months at -18°C (IQF)',
    storageCondition: 'Cool & dry place for aseptic / -18°C for frozen',
    origin: 'Ratnagiri & Devgad belts, Western India',
    description: 'The undisputed "King of Mangoes." Extracted from naturally ripened Alphonso mangoes celebrated for their unmistakable golden saffron hue, velvety smooth consistency, and captivating tropical bouquet.',
    keyFeatures: [
      'Sourced from certified coastal orchards renowned for prime terroir',
      'Available in both aseptic sterile packaging and frozen bulk formats',
      'High natural beta-carotene and rich sensory profile',
      'Meets strict international export specifications for puree purity'
    ],
    applications: [
      'Mango nectar, tropical juice blends, and cocktail mixers',
      'Ice cream, sorbet, and frozen Greek yogurt swirl',
      'Bakery fillings, mousse, tarts, and mango cheesecakes',
      'Baby food purees and fruit yogurt formulations'
    ],
    image: '/images/products/pulps/alphonso-mango-pulp.png',
    isFeatured: true
  },
  {
    id: 'red-guava-pulp',
    name: 'Red Guava Pulp',
    slug: 'red-guava-pulp',
    groupSlug: 'fruit-pulps',
    botanicalName: 'Psidium guajava',
    brix: 'Min. 8.5° – 10.5° Brix',
    ph: '3.7 – 4.2',
    packaging: '10kg / 20kg aseptic bag-in-box / 210kg drums',
    shelfLife: '24 months at ambient / frozen',
    storageCondition: 'Ambient cool storage or -18°C frozen',
    origin: 'Central India River Basin',
    description: 'Vibrant pinkish-red guava pulp processed through de-stoning and fine-mesh refining. Packed with natural vitamin C and dietary pectin, imparting a striking natural pink hue and refreshing musky aroma.',
    keyFeatures: [
      'Intense natural pink-rose coloration without artificial dyes',
      'Fine de-aerated texture free from hard stone cells',
      'High natural pectin providing excellent stabilization in blends',
      'Non-GMO, clean-label ingredient'
    ],
    applications: [
      'Pink guava juices, fruit mocktails, and carbonated beverages',
      'Jams, fruit spreads, and confection jellies',
      'Ice lollies, popsicles, and soft serve flavoring',
      'Dairy smoothies and fruit-on-the-bottom yogurts'
    ],
    image: '/images/products/pulps/red-guava-pulp.png',
    isFeatured: true
  },
  {
    id: 'avocado-pulp',
    name: 'Avocado Pulp',
    slug: 'avocado-pulp',
    groupSlug: 'fruit-pulps',
    botanicalName: 'Persea americana',
    brix: 'Natural / Non-sweetened',
    ph: '4.5 – 5.2 (Stabilized)',
    packaging: '1kg vacuum pouch / 5kg / 10kg frozen bulk pail',
    shelfLife: '18 months frozen at -18°C',
    storageCondition: 'Strict -18°C cold-chain preservation',
    origin: 'Selected High-Altitude Orchards',
    description: 'Pure, ripe Hass avocado pulp processed under controlled low-oxygen environments to inhibit enzymatic browning. Provides an ultra-smooth, rich source of healthy monounsaturated fats.',
    keyFeatures: [
      'Processed under modified atmosphere to prevent oxidation',
      'Buttery, dense consistency with fresh green hue',
      'Zero synthetic emulsifiers, trans-fats, or hydrogenated oils',
      'Defrosts directly ready-to-use for high-volume culinary lines'
    ],
    applications: [
      'Commercial guacamole manufacturing and Tex-Mex sauces',
      'Plant-based culinary dressings, dips, and vegan mayonnaises',
      'Functional breakfast smoothies and protein bowls',
      'Baking fat-replacers and vegan pastry cream'
    ],
    image: '/images/products/pulps/avocado-pulp.png',
    isFeatured: false
  },
  {
    id: 'passion-fruit-pulp',
    name: 'Passion Fruit Pulp',
    slug: 'passion-fruit-pulp',
    groupSlug: 'fruit-pulps',
    botanicalName: 'Passiflora edulis',
    brix: '13° – 16° Brix (Natural)',
    ph: '2.8 – 3.4',
    packaging: '1kg pouch / 5kg pail / 10kg / 20kg bag-in-box',
    shelfLife: '24 months frozen at -18°C',
    storageCondition: 'Store at -18°C or below',
    origin: 'Northeastern & Nilgiri Hills, India',
    description: 'Tangy, intensely fragrant purple passion fruit pulp available with seeds or de-seeded (clarified). Its punchy acidity and tropical perfume elevate beverages and gourmet patisserie.',
    keyFeatures: [
      'High natural acidity providing an electrifying citrus-tart punch',
      'Available seeded for visual crunch or seedless for smooth dosing',
      'Preserved without heat degradation to safeguard exotic top notes',
      'Natural golden-yellow color'
    ],
    applications: [
      'Cocktail cordials, craft beer flavoring, and tropical syrups',
      'Fruit glazes, mirror glazes, and tart curds',
      'Cheesecake swirls, sorbets, and gelato ripple',
      'Salad vinaigrettes and gourmet marinades'
    ],
    image: '/images/products/pulps/passion-fruit-pulp.png',
    isFeatured: true
  },
  {
    id: 'falsa-pulp',
    name: 'Falsa Pulp',
    slug: 'falsa-pulp',
    groupSlug: 'fruit-pulps',
    botanicalName: 'Grewia asiatica',
    brix: '11° – 14° Brix (Natural)',
    ph: '3.2 – 3.8',
    packaging: '1kg / 5kg / 10kg frozen containers',
    shelfLife: '18 months frozen at -18°C',
    storageCondition: 'Store at -18°C',
    origin: 'Northern Gujarat & Rajasthan borders',
    description: 'Rare exotic sherbet berry pulp extracted during the short summer harvest. Renowned in Ayurvedic traditions for its natural cooling attributes, deep ruby-violet color, and tangy-sweet profile.',
    keyFeatures: [
      'Seasonal Indian specialty fruit with potent anthocyanin antioxidants',
      'Natural deep burgundy hue that colors beverages naturally',
      'Distinctive sweet-sour palate reminiscent of dark currants and wild berries',
      'Seedless smooth extraction'
    ],
    applications: [
      'Traditional summer coolers, artisanal sodas, and mocktails',
      'Specialty ice pops, sorbets, and fruit pops',
      'Exotic fruit confectionery and craft jams',
      'Functional wellness beverages'
    ],
    image: '/images/products/pulps/falsa-pulp.png',
    isFeatured: false
  },

  // --- FRUIT SLICES & CUT FRUITS ---
  {
    id: 'alphonso-mango-slice',
    name: 'Alphonso Mango Slice',
    slug: 'alphonso-mango-slice',
    groupSlug: 'fruit-slices',
    botanicalName: 'Mangifera indica',
    brix: 'Min. 16° Brix',
    packaging: '1kg retail IQF pack / 10kg bulk carton with food-grade polybag',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Maharashtra & Gujarat, India',
    description: 'Free-flowing IQF Alphonso mango slices and dices cut from firm ripe fruit. Each piece remains separate in the pack, allowing exact portioning for baking, garnishing, and fruit salads.',
    keyFeatures: [
      'Uniform machine-cut slices and 10x10mm dices available',
      'Firm structural integrity upon gentle thawing',
      'No added syrup or sugar solutions (100% pure fruit)',
      'Free-flowing IQF format for industrial automated depositors'
    ],
    applications: [
      'Fruit tarts, pastry tops, and cake decoration',
      'Commercial muesli, breakfast bowls, and yogurt bowls',
      'Ready-to-eat dessert kits and catering trays',
      'Fruit salads and restaurant culinary prep'
    ],
    image: '/images/products/slice/alphonso-mango-slice.png',
    isFeatured: true
  },
  {
    id: 'avocado-slice',
    name: 'Avocado Slice',
    slug: 'avocado-slice',
    groupSlug: 'fruit-slices',
    botanicalName: 'Persea americana',
    brix: 'Natural',
    packaging: '1kg IQF bag / 5kg / 10kg master carton',
    shelfLife: '18 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Selected Highland Orchards',
    description: 'Individually Quick Frozen avocado crescent slices treated with natural ascorbic acid to preserve bright green rim and creamy interior texture without browning.',
    keyFeatures: [
      'Uniformly trimmed half-moon slices',
      'Retains clean slice definition upon defrosting',
      'Zero preparation labor or fruit ripening uncertainty',
      'Foodservice-ready for burgers, bowls, and salads'
    ],
    applications: [
      'Commercial sushi rolls and poke bowls',
      'Gourmet sandwich, burger, and toast layering',
      'Catering platters and airline catering meal trays',
      'Quick-service restaurant assembly lines'
    ],
    image: '/images/products/slice/avocado-slice.png'
  },
  {
    id: 'peach-slice',
    name: 'Peach Slice',
    slug: 'peach-slice',
    groupSlug: 'fruit-slices',
    botanicalName: 'Prunus persica',
    brix: '10° – 13° Brix',
    packaging: '1kg IQF bag / 10kg bulk master carton',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Himalayan Foothills & Northern belts',
    description: 'Sun-kissed yellow peach slices, peeled, pitted, and instantly frozen. Delivers luscious stone-fruit flavor and firm bite throughout the year.',
    keyFeatures: [
      'Even thickness slicing with smooth peel removal',
      'Golden yellow hue with natural red blush tones',
      'Holds shape during high-heat baking and cobbler preparation',
      'Zero artificial sweeteners or chemical preservatives'
    ],
    applications: [
      'Peach pies, crumbles, Danish pastries, and cobblers',
      'Fruit cocktail blends and frozen retail packs',
      'Cocktail bellini bases and infused fruit teas',
      'Hospitality breakfast buffets and dessert garnishes'
    ],
    image: '/images/products/slice/peach-slice.png'
  },
  

  {
    id: 'chikoo-slice',
    name: 'Chikoo Slice (Sapota)',
    slug: 'chikoo-slice',
    groupSlug: 'fruit-slices',
    botanicalName: 'Manilkara zapota',
    brix: '18° – 22° Brix (Natural high sweetness)',
    packaging: '1kg / 5kg / 10kg cartons',
    shelfLife: '18 months at -18°C',
    storageCondition: 'Store at -18°C',
    origin: 'Coastal Gujarat & Dahanu orchards',
    description: 'Peeled and de-seeded Chikoo (Sapota) slices exhibiting caramel-malt sweetness and granular brown flesh. A favorite in Indian ice creams and smoothies.',
    keyFeatures: [
      'High natural malty caramel notes',
      'Peeled and de-seeded with precision slicing',
      'Eliminates the labor and rapid spoilage of fresh sapota',
      'Popular in commercial dairy and shake franchises'
    ],
    applications: [
      'Chikoo milkshakes, thick shakes, and smoothie mixes',
      'Commercial ice cream variegates and kulfi inclusions',
      'Bakery cakes, puddings, and sweet pies',
      'Dry fruit and seed bowl mixes'
    ],
    image: '/images/products/slice/chikoo-slice.png'
  },
  {
    id: 'pineapple-titbits',
    name: 'Pineapple Titbits',
    slug: 'pineapple-titbits',
    groupSlug: 'fruit-slices',
    botanicalName: 'Ananas comosus',
    brix: '11° – 14° Brix',
    packaging: '1kg / 5kg / 10kg bulk poly-lined cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Eastern & Southern India',
    description: 'Evenly diced golden pineapple titbits prepared from sweet Queen and Kew varieties. IQF frozen without added sugar or water for clean dosing.',
    keyFeatures: [
      'Accurate geometric cut (1/8th or 1/12th cut titbits)',
      'Crisp, fibrous chew with pleasant sweet-tart balance',
      'Ideal moisture release under baking conditions',
      'Free-flowing pieces for automated packaging lines'
    ],
    applications: [
      'Commercial pizza toppings (Hawaiian style) and savory ready meals',
      'Bakery upside-down cakes, tarts, and Danish pastries',
      'Fruit salads, sweet & sour sauces, and salsas',
      'Cocktail garnishing and tropical mocktail mixes'
    ],
    image: '/images/products/slice/pineapple-titbits.png'
  },

  // --- BERRIES & CHERRIES ---
  {
    id: 'strawberry',
    name: 'Strawberry',
    slug: 'strawberry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Fragaria × ananassa',
    brix: '7° – 9.5° Brix',
    packaging: '1kg / 2.5kg polybags / 10kg master carton',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Store at -18°C',
    origin: 'Mahabaleshwar & Himalayan Valleys',
    description: 'Calibrated grade-A strawberries, destemmed and washed in ozone-treated cold water before cryogenic freezing. Retains ruby exterior and juicy flavor.',
    keyFeatures: [
      'Calibrated size grading (15–25mm / 25–35mm)',
      'Intact calyx-free whole fruit with bright scarlet color',
      'Naturally low in calories, high in vitamin C and polyphenols',
      'Excellent performance in thaw-and-serve desserts'
    ],
    applications: [
      'Fruit compotes, jams, and strawberry coulis',
      'Ice cream churn additions, sorbets, and fruit bars',
      'Smoothie packs and beverage blends',
      'Bakery tart fillings and waffle/pancake toppings'
    ],
    image: '/images/products/berry/strawberry.png',
    isFeatured: true
  },
  {
    id: 'black-jamun',
    name: 'Black Jamun',
    slug: 'black-jamun',
    groupSlug: 'berries-cherries',
    botanicalName: 'Syzygium cumini',
    brix: '11° – 14° Brix',
    packaging: '1kg pouch / 5kg / 10kg master carton',
    shelfLife: '20 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Gujarat & Central India',
    description: 'De-seeded and whole Indian Black Jamun (Java Plum). Famed for its deep midnight-purple skin, astringent-sweet flesh, and prominent position in diabetic wellness nutrition.',
    keyFeatures: [
      'Rich anthocyanin and jamboline compound content',
      'Available with seed removed or as whole berry',
      'Gives desserts a natural intense violet-purple coloration',
      'High demand among wellness and health-oriented food brands'
    ],
    applications: [
      'Jamun shots, health juices, and functional wellness beverages',
      'Gourmet Jamun ice cream and kulfi formulations',
      'Herbal syrups, jellies, and dietary supplements',
      'Artisanal sorbets and cocktail bitters'
    ],
    image: '/images/products/berry/black-jamun.png',
    isFeatured: true
  },
  {
    id: 'lychee',
    name: 'Lychee',
    slug: 'lychee',
    groupSlug: 'berries-cherries',
    botanicalName: 'Litchi chinensis',
    brix: '15° – 18° Brix',
    packaging: '1kg / 5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Bihar & Sub-Himalayan belt',
    description: 'Peeled, de-seeded pearlescent lychee arils. Celebrated for their floral fragrance, translucent white pulp, and natural honey-like sweetness.',
    keyFeatures: [
      'Clean peeled and de-seeded aril meat',
      'Retains delicate aromatic floral compounds',
      'Zero syrup additions—unadulterated natural fruit',
      'Popular in Asian dining and international beverage blends'
    ],
    applications: [
      'Lychee martinis, mocktails, and floral sparkling sodas',
      'Asian desserts, fruit jellies, and bubble tea toppings',
      'Gourmet sorbets and ice cream ripple pastes',
      'Pastry fruit baskets and tarts'
    ],
    image: '/images/products/berry/lychee.png'
  },
  {
    id: 'raspberry',
    name: 'Raspberry',
    slug: 'raspberry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Rubus idaeus',
    brix: '8° – 11° Brix',
    packaging: '1kg / 2.5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Temperate Orchards',
    description: 'Whole IQF red raspberries harvested with gentle precision. Delicate drupelets hold their hollow structure, offering a crisp tartness and intoxicating perfume.',
    keyFeatures: [
      'Over 90% whole berry ratio (minimal crumble/breakage)',
      'Brilliant deep crimson color',
      'High natural citric and malic balance for clean acidity',
      'Indispensable for fine dining and commercial confectionery'
    ],
    applications: [
      'Patisserie tartlets, eclairs, and chocolate fillings',
      'High-fruit jams and dessert coulis',
      'Craft beers, fruit ciders, and gin infusions',
      'Smoothie mixes and muesli additions'
    ],
    image: '/images/products/berry/raspberry.png'
  },
  {
    id: 'blackberry',
    name: 'Blackberry',
    slug: 'blackberry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Rubus fruticosus',
    brix: '9° – 12° Brix',
    packaging: '1kg / 2.5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Temperate Cultivation Zones',
    description: 'Plump, glossy black drupelets displaying an exquisite balance of earthy richness and tart sweetness. Individually frozen to prevent bleeding.',
    keyFeatures: [
      'Plump whole drupelet integrity without juice weeping',
      'Deep purple-black gloss and firm texture',
      'High natural bioflavonoids and dietary fiber',
      'Uniform berry caliber'
    ],
    applications: [
      'Berry pies, fruit crumbles, and cobblers',
      'Gourmet yogurt swirls and dairy preparations',
      'Dark berry sauces for venison, poultry, and cheesecake',
      'Beverage syrups and smoothies'
    ],
    image: '/images/products/berry/blackberry.png'
  },
  {
    id: 'blueberry',
    name: 'Blueberry',
    slug: 'blueberry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Vaccinium corymbosum',
    brix: '11° – 14° Brix',
    packaging: '1kg pouch / 5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Cold-Climate Cultivation Belts',
    description: 'Grade-A cultivated blueberries frozen through fluidized bed IQF tunnels to maintain their natural waxy bloom and firm skin burst.',
    keyFeatures: [
      'Intact silver-blue natural bloom on berry surface',
      'Resistant to thermal burst during commercial baking',
      'High anthocyanin content for cognitive and heart health positioning',
      'Standardized size grading'
    ],
    applications: [
      'Commercial blueberry muffins, bagels, and pancake mixes',
      'Premium Greek yogurts and kefir fruit bases',
      'Granola bars, oatmeal cups, and breakfast cereals',
      'Frozen fruit smoothies and sorbets'
    ],
    image: '/images/products/berry/blueberry.png',
    isFeatured: true
  },
  {
    id: 'cranberry',
    name: 'Cranberry',
    slug: 'cranberry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Vaccinium macrocarpon',
    brix: '7° – 9° Brix',
    packaging: '1kg / 5kg / 10kg bulk carton',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Selected Northern Bogs',
    description: 'Whole crisp cranberries possessing bold scarlet color and sharp astringent tang. Exceptional culinary performance in holiday sauces, baking, and blending.',
    keyFeatures: [
      'Firm skin with vibrant deep red pigmentation',
      'High natural proanthocyanidins (PACs)',
      'Cooks down smoothly into glistening jams and relish',
      '100% unsweetened raw frozen berries'
    ],
    applications: [
      'Cranberry sauces, relishes, and Thanksgiving condiments',
      'Holiday breads, scones, and orange-cranberry cookies',
      'Juice blends and cocktail mixers',
      'Nutritional health bars'
    ],
    image: '/images/products/berry/cranberry.png '
  },
  {
    id: 'sweet-cherry',
    name: 'Sweet Cherry',
    slug: 'sweet-cherry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Prunus avium',
    brix: '16° – 20° Brix',
    packaging: '1kg / 2.5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'High-Altitude Orchards',
    description: 'Pitted sweet dark cherries boasting succulent ruby flesh and high natural brix. Carefully pitted by mechanical corers to minimize fruit bruising.',
    keyFeatures: [
      'Pitted (>99.9% pit-free guarantee)',
      'Rich wine-red color with plump flesh',
      'High natural sugars without added sweeteners',
      'Ideal for whole-fruit inclusions'
    ],
    applications: [
      'Black Forest cakes, cherry clafoutis, and strudels',
      'Gourmet cherry gelato and ice cream churns',
      'Cocktail garnishes and mocktail bases',
      'Fruit compotes and waffle toppings'
    ],
    image: '/images/products/berry/sweet-cherry.png'
  },
  {
    id: 'sour-cherry',
    name: 'Sour Cherry',
    slug: 'sour-cherry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Prunus cerasus',
    brix: '12° – 15° Brix',
    packaging: '1kg / 5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Temperate Highland Regions',
    description: 'Pitted Montmorency sour cherries renowned for their bright red color, tart flavor profile, and prominent role in classic baking and fruit ciders.',
    keyFeatures: [
      'Crisp tartness that balances sweet pastry doughs',
      'Vibrant ruby red translucence',
      'High natural melatonin and anti-inflammatory compounds',
      'Clean pitted fruit pieces'
    ],
    applications: [
      'Classic sour cherry pies, turnovers, and Danishes',
      'Craft sour beers, fruit lambics, and ciders',
      'Sauces for roasted meats and game poultry',
      'Tart fruit preserves'
    ],
    image: '/images/products/berry/sour-cherry.png'
  },
  {
    id: 'blackcurrant',
    name: 'Blackcurrant',
    slug: 'blackcurrant',
    groupSlug: 'berries-cherries',
    botanicalName: 'Ribes nigrum',
    brix: '12° – 15° Brix',
    packaging: '1kg / 5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Cold-Climate European Belts',
    description: 'Small, aromatic midnight-black currants delivering an intense, complex bouquet with herbal notes and high vitamin C acidity.',
    keyFeatures: [
      '4x more vitamin C than oranges by weight',
      'Deep violet color with distinctive aromatic profile',
      'Stem-free (destemmed) clean IQF format',
      'High natural pectin for rapid jelly set'
    ],
    applications: [
      'Cassis cordials, fruit teas, and ribena-style syrups',
      'Dairy yogurts and rich ice cream ripples',
      'Confectionery jellies and hard candies',
      'Nutraceutical beverage shots'
    ],
    image: '/images/products/berry/blackcurrant.png'
  },
  {
    id: 'red-currant',
    name: 'Red Currant',
    slug: 'red-currant',
    groupSlug: 'berries-cherries',
    botanicalName: 'Ribes rubrum',
    brix: '8° – 11° Brix',
    packaging: '1kg / 5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Temperate European Belts',
    description: 'Glistening jewel-like red berries prized by pastry chefs for their striking translucent appearance and sharp, refreshing acidity.',
    keyFeatures: [
      'Translucent ruby beads that act as natural edible garnishes',
      'Delicate skin with refreshing tart pop',
      'Destemmed and free-flowing',
      'Maintains gloss upon gentle thawing'
    ],
    applications: [
      'Patisserie garnishes, wedding cakes, and dessert plates',
      'Red currant jelly and glazes for poultry',
      'Fruit compotes and summer berry puddings',
      'Cocktail floats and punch bowls'
    ],
    image: '/images/products/berry/red-currant.png'
  },
  {
    id: 'mixed-berries',
    name: 'Mixed Berries',
    slug: 'mixed-berries',
    groupSlug: 'berries-cherries',
    botanicalName: 'Berry Blend (Fragaria, Rubus, Vaccinium)',
    brix: '10° – 13° Brix (Balanced)',
    packaging: '1kg / 2.5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Curated Orchard Blends',
    description: 'A harmonious blend of strawberries, blueberries, blackberries, and raspberries. Pre-blended at standardized ratios for seamless industrial and culinary use.',
    keyFeatures: [
      'Balanced blend of sweet, tart, and floral berry varieties',
      'Vibrant color palette from ruby red to deep indigo',
      'Ready-to-blend format saving kitchen mixing time',
      'Consistent berry distribution across batches'
    ],
    applications: [
      'Acai and berry smoothie bowls',
      'Mixed berry pies, crumbles, and dessert toppings',
      'Dairy yogurts and ice cream swirls',
      'Breakfast porridge and pancake toppings'
    ],
    image: '/images/products/berry/mixed-berries.png',
    isFeatured: true
  },
  {
    id: 'mulberry',
    name: 'Mulberry',
    slug: 'mulberry',
    groupSlug: 'berries-cherries',
    botanicalName: 'Morus nigra',
    brix: '12° – 16° Brix',
    packaging: '1kg / 5kg / 10kg cartons',
    shelfLife: '20 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Sub-Himalayan & Western India Belts',
    description: 'Long, elongated dark black-purple mulberries with honeyed sweet undertones. Harvested gently with drop-cloths to prevent skin bruising.',
    keyFeatures: [
      'Elongated berry structure with succulent juice pods',
      'Delicate, mild sweetness with notes of dried fig and blackberry',
      'Rich in resveratrol, iron, and anthocyanins',
      'Rare specialty fruit offering high menu novelty'
    ],
    applications: [
      'Artisan gelato and specialty ice cream flavors',
      'Mulberry syrups, cordials, and fruit reductions',
      'Gourmet tarts and rustic fruit loaves',
      'Ayurvedic and wellness smoothie bowls'
    ],
    image: '/images/products/berry/mulberry.png'
  },

  // --- WHOLE FRUITS ---
  {
    id: 'strawberry-whole',
    name: 'Strawberry Whole',
    slug: 'strawberry-whole',
    groupSlug: 'whole-fruits',
    botanicalName: 'Fragaria × ananassa',
    brix: '8° – 10° Brix',
    packaging: '1kg polybag / 10kg master carton',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Mahabaleshwar Plateau, India',
    description: 'Prime calibrated whole strawberries selected for structural firmness and conical symmetry. Frozen whole to maintain shape for dipped confections and bakery decor.',
    keyFeatures: [
      'Uniform conical shape and size calibration',
      'Individually quick frozen to preserve cellular turgor',
      'Washed and sanitized in organic fruit washes',
      'Excellent holding power on bakery display items'
    ],
    applications: [
      'Chocolate-dipped whole frozen strawberries',
      'Buffet fruit displays and hotel culinary service',
      'Whole fruit canning and premium preserve manufacturing',
      'Decorative cake and gateau toppings'
    ],
    image: '/images/products/whole/strawberry.png',
    isFeatured: false
  },
  {
    id: 'black-jamun-whole',
    name: 'Black Jamun Whole',
    slug: 'black-jamun-whole',
    groupSlug: 'whole-fruits',
    botanicalName: 'Syzygium cumini',
    brix: '11° – 14° Brix',
    packaging: '1kg / 5kg / 10kg bulk carton',
    shelfLife: '20 months at -18°C',
    storageCondition: 'Store at -18°C',
    origin: 'Gujarat, India',
    description: 'Whole Indian Black Jamun with stone intact. Preserves the full botanical integrity of the fruit for traditional culinary, therapeutic, and extract manufacturing.',
    keyFeatures: [
      'Complete whole fruit preserving seed therapeutics',
      'Deep, unblemished purple skin',
      'Zero thermal damage through rapid IQF tunnel freezing',
      'Targeted for wellness food formulators and herbal tea producers'
    ],
    applications: [
      'Herbal nutraceutical extracts and health beverages',
      'Traditional Ayurvedic decoctions and syrups',
      'Food service regional culinary specialties',
      'Bulk export for ethnic grocery markets'
    ],
    image: '/images/products/whole/black-jamun.png'
  },
  {
    id: 'lychee-whole',
    name: 'Lychee Whole',
    slug: 'lychee-whole',
    groupSlug: 'whole-fruits',
    botanicalName: 'Litchi chinensis',
    brix: '16° – 19° Brix',
    packaging: '1kg / 5kg / 10kg master cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Bihar & Uttaranchal Belts, India',
    description: 'Whole lychees with shell or peeled whole fruit options. Locks in floral juice and natural aromatics for export distribution and catering.',
    keyFeatures: [
      'Harvested at peak maturity with rich sugar development',
      'Protective cryogenic freezing prevents husk browning',
      'Sweet, perfumed aroma and tender juicy pulp',
      'Extended shelf life compared to perishable fresh lychee'
    ],
    applications: [
      'Export distribution for ethnic Asian and Middle Eastern retail',
      'Hospitality fruit displays and banquets',
      'Industrial juice pressing and cordial manufacturing',
      'Gourmet desserts'
    ],
    image: '/images/products/whole/lychee.png'
  },
  {
    id: 'sweet-cherry-whole',
    name: 'Sweet Cherry Whole',
    slug: 'sweet-cherry-whole',
    groupSlug: 'whole-fruits',
    botanicalName: 'Prunus avium',
    brix: '17° – 21° Brix',
    packaging: '1kg / 5kg / 10kg cartons',
    shelfLife: '24 months at -18°C',
    storageCondition: 'Keep frozen at -18°C',
    origin: 'Kashmir & Himachal Orchards',
    description: 'Intact whole sweet cherries with stem options available. Perfect for decorative bakery displays, cocktails, and fruit packaging.',
    keyFeatures: [
      'Available with stems attached for cocktail elegance',
      'Rich burgundy luster and firm skin',
      'Natural high sweetness without sugar soaking',
      'Carefully graded for size uniformity'
    ],
    applications: [
      'Gourmet cocktail and bar mixology garnish',
      'Bakery showpieces and wedding dessert displays',
      'Hotel buffet platters and charcuterie accompaniments',
      'Gourmet compotes and brandied cherries'
    ],
    image: '/images/products/whole/sweet-cherry.png'
  },

  // --- FRUIT POWDERS ---
  {
    id: 'mango-powder',
    name: 'Mango Powder (Spray Dried / Dehydrated)',
    slug: 'mango-powder',
    groupSlug: 'fruit-powders',
    botanicalName: 'Mangifera indica',
    brix: 'Concentrated Powder Form',
    packaging: '1kg aluminum foil bag / 10kg / 20kg moisture-barrier drum',
    shelfLife: '24 months in sealed ambient dry storage',
    storageCondition: 'Cool, dry storage below 25°C, away from moisture & direct sunlight',
    origin: 'Gujarat Processing Facility, India',
    description: '100% natural spray-dried mango fruit powder manufactured from premium Alphonso and Totapuri pulp. Retains characteristic mango flavor, golden color, and instant solubility.',
    keyFeatures: [
      'Fine free-flowing yellow-golden powder',
      'Instant solubility in cold and room temperature water',
      'Zero artificial flavors, synthetic colors, or harmful preservatives',
      'Shelf-stable at ambient conditions with moisture-barrier liner'
    ],
    applications: [
      'Dry beverage premixes, instant juice powders, and milk tea powders',
      'Confectionery fondants, center-fillings, and hard candies',
      'Bakery cake mixes, icing powders, and biscuit creams',
      'Snack seasoning blends and fruit chips coating'
    ],
    image: '/images/products/powders/mango-powder.png',
    isFeatured: true
  },
  {
    id: 'guava-powder',
    name: 'Guava Powder',
    slug: 'guava-powder',
    groupSlug: 'fruit-powders',
    botanicalName: 'Psidium guajava',
    brix: 'Concentrated Powder Form',
    packaging: '1kg foil pouch / 10kg / 20kg poly-lined fiber drum',
    shelfLife: '24 months in sealed dry packaging',
    storageCondition: 'Store in cool dry conditions below 25°C',
    origin: 'India',
    description: 'Dehydrated pink guava powder preserving the intoxicating tropical scent, delicate pink hue, and natural vitamin C. Perfect for dry seasoning and instant drink mixes.',
    keyFeatures: [
      'High retention of heat-sensitive ascorbic acid (Vitamin C)',
      'Subtle natural pastel-pink tone',
      'Free from anticaking agents or artificial fillers',
      'Clean solubility in food matrices'
    ],
    applications: [
      'Spicy chaat seasonings, fruit salts, and snack dustings',
      'Instant drink sachets and sports rehydration powders',
      'Chewable vitamin C tablets and nutraceutical gummies',
      'Yogurt powders and dessert puddings'
    ],
    image: '/images/products/powders/guava-powder.png'
  },
  {
    id: 'jamun-powder',
    name: 'Jamun Powder',
    slug: 'jamun-powder',
    groupSlug: 'fruit-powders',
    botanicalName: 'Syzygium cumini',
    brix: 'Concentrated Powder Form',
    packaging: '1kg vacuum pouch / 10kg / 20kg fiber drum',
    shelfLife: '24 months under airtight seal',
    storageCondition: 'Store below 25°C in dark, dry conditions',
    origin: 'India',
    description: 'Pure dehydrated Jamun fruit and seed extract powder. Renowned across herbal and clinical nutrition for its glycemic management and antioxidant attributes.',
    keyFeatures: [
      'Concentrated anthocyanin profile with characteristic dark purple color',
      'Standardized for polyphenol and bioactive marker content',
      'Available as pure fruit powder or fruit-plus-seed powder formulation',
      'Ideal for dietary supplements, capsules, and green powders'
    ],
    applications: [
      'Diabetic wellness dietary supplements and capsules',
      'Superfood greens blends and protein powders',
      'Natural food coloring for beverages and confectionery',
      'Herbal teas and functional botanical extracts'
    ],
    image: '/images/products/powders/jamun-powder.png'
  },
  {
    id: 'strawberry-powder',
    name: 'Strawberry Powder',
    slug: 'strawberry-powder',
    groupSlug: 'fruit-powders',
    botanicalName: 'Fragaria × ananassa',
    brix: 'Concentrated Powder Form',
    packaging: '1kg foil pouch / 10kg / 20kg fiber drum',
    shelfLife: '24 months dry sealed',
    storageCondition: 'Store below 25°C in airtight container',
    origin: 'India',
    description: 'Fine spray-dried strawberry powder retaining the sweet berry aroma, delicate red hue, and clean fruit acids. Enhances bakery batters, ice cream coatings, and health drinks.',
    keyFeatures: [
      'Intense natural strawberry bouquet and authentic taste',
      'Uniform fine mesh size (80–100 mesh) for smooth blending',
      'No synthetic red color dyes (Allura red free)',
      'Stable color in dry culinary and dairy blends'
    ],
    applications: [
      'Milkshake premixes, protein shakes, and strawberry milk powders',
      'White chocolate berry coatings, ganaches, and macarons',
      'Breakfast cereal coatings and fruit bar fillings',
      'Instant smoothie sachets and dessert dustings'
    ],
    image: '/images/products/powders/strawberry-powder.png'
  }
];

export const getProductsByGroup = (groupSlug: string): Product[] => {
  return products.filter((p) => p.groupSlug === groupSlug);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.isFeatured);
};
