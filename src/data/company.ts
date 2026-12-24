import { CompanyInfo } from '../types';

export const companyData: CompanyInfo = {
  name: 'Narmada Food',
  legalName: 'Narmada Foods Products Pvt. Ltd.',
  tagline: 'Pure Fruit Ingredients for Global Industry',
  established: 'Dedicated B2B Fruit Processing & Cold-Chain Exporter',
  mission: 'To deliver nature’s finest fruits in their unadulterated state to global food manufacturers, ice cream makers, and industrial processors through world-class processing and cold-chain reliability.',
  vision: 'To be the trusted global ingredient partner of choice for leading food brands, known for unwavering quality consistency, ethical farm partnerships, and sustainable agricultural stewardship.',
  overview: [
    'Narmada Foods is a premier Indian manufacturer and exporter specializing in high-grade tropical fruit pulps, Individually Quick Frozen (IQF) fruit slices, berries, and dehydrated fruit powders.',
    'We bridge the gap between conscientious farm cultivation and high-throughput industrial food manufacturing. Our integrated infrastructure encompasses state-of-the-art IQF tunnels, aseptic sterilizers, automated optical sorters, and deep sub-zero cold storage facilities maintaining an uninterrupted cold chain at -18°C to -25°C.'
  ],
  infrastructure: [
    {
      title: 'Cryogenic IQF Freezing Tunnels',
      description: 'Ultra-fast individual quick freezing preserves cellular structure, preventing ice crystal rupture and locking in natural juices, texture, and color.',
      icon: 'Snowflake'
    },
    {
      title: 'Aseptic Sterilization & Bag-in-Box',
      description: 'Sterile thermal processing with rapid cooling into barrier-lined aseptic drums and cartons, ensuring up to 24 months shelf life without synthetic preservatives.',
      icon: 'ShieldCheck'
    },
    {
      title: 'Deep Sub-Zero Cold Storage (-25°C)',
      description: 'Multi-chamber temperature-controlled cold warehousing with 24/7 digital telemetry, guaranteeing zero thermal fluctuation from processing to export container dispatch.',
      icon: 'Warehouse'
    },
    {
      title: 'Automated Optical & Laser Sorting',
      description: 'Advanced vision grading systems that detect and eliminate color defects, foreign material, and immature fruit with sub-millimeter precision.',
      icon: 'Scan'
    },
    {
      title: 'In-House Microbiological Laboratory',
      description: 'Fully equipped laboratory performing testing on Brix, total acidity, pH, total plate count, yeast & mold, and pesticide residue verification per international Codex standards.',
      icon: 'FlaskConical'
    },
    {
      title: 'Direct Orchard Procurement Network',
      description: 'Direct partnerships with over 1,500 contracted growers practicing sustainable orchard management, ensuring full traceability from farm block to finished pack.',
      icon: 'Trees'
    }
  ],
  qualityPillars: [
    {
      title: 'Zero Adulteration & Clean Label',
      description: 'No synthetic colors, chemical aromas, artificial gums, or foreign fillers. Just authentic single-ingredient or standardized pure fruit.',
      icon: 'CheckCircle2'
    },
    {
      title: 'Continuous Cold-Chain Integrity',
      description: 'Temperature-monitored refrigerated transport and pre-chilled staging bays ensure that frozen shipments never exceed -18°C at any transfer point.',
      icon: 'ThermometerSnowflake'
    },
    {
      title: 'Industrial Batch Standardization',
      description: 'Rigorous blending protocols to guarantee consistent Brix, viscosity, and sensory notes across bulk production batches throughout the year.',
      icon: 'Sliders'
    },
    {
      title: 'Traceability & Export Compliance',
      description: 'Comprehensive batch serialization from farm cluster to shipping container, complete with phytosanitary certification and export documentation.',
      icon: 'FileCheck'
    }
  ],
  certifications: [
    {
      name: 'FSSAI Licensed & Inspected',
      issuer: 'Food Safety and Standards Authority of India',
      description: 'State-of-the-art facility operating under full regulatory food safety licenses with ongoing compliance.'
    },
    {
      name: 'HACCP & GMP Principles',
      issuer: 'International Hazard Analysis Critical Control Point',
      description: 'Strict critical control points implemented across sorting, blanching, pasteurization, and aseptic packaging.'
    },
    {
      name: 'APEDA Registered Exporter',
      issuer: 'Agricultural and Processed Food Products Export Development Authority',
      description: 'Authorized Indian exporter compliant with international phytosanitary and export grade requirements.'
    },
    {
      name: 'ISO 22000 Food Safety System Aligned',
      issuer: 'Global Food Safety Standards',
      description: 'Standardized management systems governing personnel hygiene, equipment sanitization, and allergen control.'
    }
  ],
  clientSegments: [
    {
      segment: 'Ice Cream & Artisanal Gelato Producers',
      description: 'High-viscosity, seeds-free and seeded fruit pulps that disperse smoothly in dairy bases without ice recrystallization.',
      typicalNeeds: 'Standardized Brix, rich natural aroma, free-flowing pulps, 5kg / 20kg food-grade pails.'
    },
    {
      segment: 'Beverage & Juice Manufacturers',
      description: 'Aseptic purees and concentrates designed for continuous industrial blending, bottling, and tetra-pack lines.',
      typicalNeeds: 'Aseptic 215kg drums, stable suspension, certified microbio parameters, high natural beta-carotene.'
    },
    {
      segment: 'Commercial Bakeries & Patisseries',
      description: 'Bake-stable fruit slices, IQF dices, and concentrated fruit powders that resist water weepage under thermal baking.',
      typicalNeeds: '10x10mm dices, even slice thicknesses, non-clumping IQF cartons, clean visual appearance.'
    },
    {
      segment: 'Hotels, Restaurants & Catering (HORECA)',
      description: 'Ready-to-use fruit pulps and portioned frozen cuts that eliminate labor, seasonal price volatility, and fruit spoilage.',
      typicalNeeds: '1kg vacuum pouches, rapid defrosting capability, zero knife prep, premium plate presentation.'
    },
    {
      segment: 'Global Importers & Food Distributors',
      description: 'Reliable FCL (Full Container Load) supply with tailored private labeling, multilingual documentation, and scheduled harvests.',
      typicalNeeds: 'FCL Reefer containers (-18°C), palletized loads, phytosanitary clearance, Certificates of Analysis (COA).'
    },
    {
      segment: 'Nutraceutical & Healthy Snack Producers',
      description: '100% natural fruit powders and freeze-dried pieces for clean-label meal replacement shakes, infant foods, and bars.',
      typicalNeeds: 'Fine mesh powder (80–100 mesh), moisture barrier liners, antioxidant retention, zero carrier fillers.'
    }
  ]
};
