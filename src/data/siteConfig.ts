import { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  name: 'Narmada Food',
  tagline: 'Premium Fruit Pulps, Frozen Slices & Natural Ingredients for Global Food Industry',
  contact: {
    phone: '+919130097387',
    phoneDisplay: '+91 91300 97387',
    whatsapp: '919130097387',
    whatsappDisplay: '+91 91300 97387',
    address: 'Narmada Food Processing Park, National Highway 48 Corridor, Bharuch / Vadodara Region, Gujarat 392001, India',
    facilityAddress: 'Pune, Maharashtra, India',
    workingHours: 'Mon – Sat: 9:00 AM – 6:30 PM (IST) | Export Desk: 24/7 Response'
  },
  navigation: [
    { name: 'Home', path: '/' },
    { name: 'Products & Catalogue', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Quality & Standards', path: '/quality' },
    { name: 'Contact Us', path: '/contact' }
  ],
  socials: {
    whatsapp: 'https://wa.me/919130097387'
  }
};

export const exportRegions = [
  { name: 'Middle East (GCC)', ports: 'Jebel Ali, Dammam, Doha, Kuwait Port', transit: '4–7 Days' },
  { name: 'Europe & UK', ports: 'Rotterdam, Felixstowe, Hamburg, Antwerp', transit: '18–24 Days' },
  { name: 'North America', ports: 'New York / New Jersey, Savannah, Long Beach', transit: '28–34 Days' },
  { name: 'Southeast Asia & Far East', ports: 'Singapore, Port Klang, Bangkok, Ho Chi Minh', transit: '10–14 Days' },
  { name: 'Domestic India', ports: 'Pan-India Reefer Logistics Fleet (-18°C)', transit: '24–48 Hours' }
];
