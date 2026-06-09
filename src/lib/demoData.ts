import type { Product } from '@/types';

// Deterministic programmatic generator for 150 products (50 Kurtis, 50 Pajamas, 50 Kurti Pajama Sets)
function generateProducts(): Product[] {
  const products: Product[] = [];
  
  const colors = [
    { name: 'Emerald Green', hex: '#00695C' },
    { name: 'Royal Blue', hex: '#1565C0' },
    { name: 'Ivory White', hex: '#FFFFF0' },
    { name: 'Blush Pink', hex: '#E91E6C' },
    { name: 'Mustard Yellow', hex: '#F9A825' },
    { name: 'Maroon Red', hex: '#6B1C2A' },
    { name: 'Teal Blue', hex: '#00838F' },
    { name: 'Lavender Purple', hex: '#CE93D8' },
    { name: 'Sage Green', hex: '#8B9A7B' },
    { name: 'Coral Orange', hex: '#FF7043' },
    { name: 'Sky Blue', hex: '#87CEEB' },
    { name: 'Magenta Pink', hex: '#D81B60' },
    { name: 'Rust Orange', hex: '#EF6C00' },
    { name: 'Midnight Black', hex: '#212121' },
    { name: 'Wine Red', hex: '#4A121D' },
    { name: 'Peach Cream', hex: '#FFAB91' },
    { name: 'Indigo Blue', hex: '#1A237E' },
    { name: 'Mint Green', hex: '#A7FFEB' }
  ];

  const fabrics = [
    'Chanderi Silk', 'Premium Georgette', 'Fine Mul Cotton', 
    'Organza Silk', 'Soft Rayon Blend', 'Royal Velvet', 
    'European Linen', 'Pure Art Silk', 'Banarasi Silk'
  ];

  const prints = [
    'Chikankari hand-embroidery', 'Bandhani tie-dye print', 
    'Jaipur Block Print', 'Woven Zari Work', 'Gota Patti lace border', 
    'Kalamkari temple art print', 'Ajrakh natural dye print', 
    'Pochampally Ikat weave', 'Schiffli lace embroidery'
  ];

  const unsplashPhotoIds = [
    'photo-1610030469983-98e550d6193c',
    'photo-1610030470296-6e93eb5d73fa',
    'photo-1610030469668-93535c17b6b3',
    'photo-1608748010899-18f300247112',
    'photo-1621184455862-c163dfb30e0f',
    'photo-1610030470243-c0d16cf2987a',
    'photo-1610030469956-62a265691c9e',
    'photo-1595777457583-95e059d581b8',
    'photo-1610030470292-4919bc892556',
    'photo-1583391733956-3750e0ff4e8b',
    'photo-1610030469931-eebcb8b8f2d5',
    'photo-1610030470124-7be4dc34b22c',
    'photo-1610030469688-662ebcaeb5f0',
    'photo-1610030469989-d2d8869c9b13',
    'photo-1610030469957-c4e13e01bc6f',
    'photo-1610030469856-1d16eb5f1592',
    'photo-1610030470008-04a43b22b10a',
    'photo-1610030470196-1c4b4fe857ec',
    'photo-1610030469974-bc4832df51c4',
    'photo-1610030469766-db2ebdc9a45e',
    'photo-1610030470068-d0ad3712b7f0'
  ];

  const occasions = ['Daily Wear', 'Festive', 'Party', 'Office Wear', 'Casual Wear', 'Wedding'];
  const sizes = ['S', 'M', 'L', 'XL', 'XXL', '3XL'];

  const getSKU = (catCode: string, num: number) => `KP-${catCode}-${String(num).padStart(3, '0')}`;

  // 1. Generate 50 Kurtis (c1, kurtis)
  for (let i = 1; i <= 50; i++) {
    const color = colors[i % colors.length];
    const fabric = fabrics[i % fabrics.length];
    const print = prints[i % prints.length];
    const photoId = unsplashPhotoIds[i % unsplashPhotoIds.length];
    const name = `${color.name} ${print.replace(' print', '').replace(' weave', '')} ${fabric} Kurti`;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const price = 129900 + (i * 7000); 
    const salePrice = i % 3 === 0 ? Math.round(price * 0.8) : undefined;
    const discount = salePrice ? 20 : undefined;

    products.push({
      _id: `k-${i}`,
      name,
      slug,
      description: `A beautiful ${name.toLowerCase()} featuring premium ${fabric.toLowerCase()} fabric decorated with traditional ${print.toLowerCase()}. Effortlessly chic and designed for comfort.`,
      sku: getSKU('KT', i),
      basePrice: price,
      salePrice,
      discount,
      category: { _id: 'c1', name: 'Kurtis', slug: 'kurtis', order: 1, isActive: true },
      images: [
        { url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&h=800&q=80`, alt: name, isPrimary: true },
        { url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&h=800&q=80&fp-y=0.2&zoom=1.5`, alt: `${name} Detail`, isPrimary: false }
      ],
      variants: sizes.map(size => ({
        size,
        color: color.name,
        colorHex: color.hex,
        stock: 5 + (i % 10),
        sku: `${getSKU('KT', i)}-${size}`
      })),
      fabric,
      occasion: [occasions[i % occasions.length], occasions[(i + 1) % occasions.length]],
      tags: ['kurti', fabric.toLowerCase(), color.name.toLowerCase()],
      ratingSummary: { average: +(4.0 + (i % 10) * 0.1).toFixed(1), count: 20 + i * 4 },
      isFeatured: i % 10 === 0,
      isNewArrival: i % 7 === 0,
      isBestSeller: i % 8 === 0,
      isTrending: i % 6 === 0,
      status: 'active',
      createdAt: '2025-05-01',
      updatedAt: '2025-05-01'
    });
  }

  // 2. Generate 50 Pajamas (c6, bottom-wear)
  for (let i = 1; i <= 50; i++) {
    const color = colors[(i + 2) % colors.length];
    const fabric = fabrics[(i + 1) % fabrics.length];
    const photoId = unsplashPhotoIds[(i + 4) % unsplashPhotoIds.length];
    const name = `${color.name} ${fabric} Palazzo Pajama`;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const price = 79900 + (i * 4000); 
    const salePrice = i % 4 === 0 ? Math.round(price * 0.85) : undefined;
    const discount = salePrice ? 15 : undefined;

    products.push({
      _id: `p-${i}`,
      name,
      slug,
      description: `Comfortable ${name.toLowerCase()} featuring soft elastic waist, breathable ${fabric.toLowerCase()} fabric, and clean ethnic design. Fits perfectly as daily wear or loungewear.`,
      sku: getSKU('PJ', i),
      basePrice: price,
      salePrice,
      discount,
      category: { _id: 'c6', name: 'Bottom Wear', slug: 'bottom-wear', order: 6, isActive: true },
      images: [
        { url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&h=800&q=80`, alt: name, isPrimary: true },
        { url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&h=800&q=80&fp-y=0.2&zoom=1.5`, alt: `${name} Detail`, isPrimary: false }
      ],
      variants: sizes.map(size => ({
        size,
        color: color.name,
        colorHex: color.hex,
        stock: 8 + (i % 12),
        sku: `${getSKU('PJ', i)}-${size}`
      })),
      fabric,
      occasion: ['Casual Wear', 'Daily Wear'],
      tags: ['pajama', 'palazzo', fabric.toLowerCase(), color.name.toLowerCase()],
      ratingSummary: { average: +(4.2 + (i % 8) * 0.1).toFixed(1), count: 15 + i * 3 },
      isFeatured: i % 11 === 0,
      isNewArrival: i % 8 === 0,
      isBestSeller: i % 9 === 0,
      isTrending: i % 7 === 0,
      status: 'active',
      createdAt: '2025-05-01',
      updatedAt: '2025-05-01'
    });
  }

  // 3. Generate 50 Kurti Pajama Sets (c2, pajama-sets)
  for (let i = 1; i <= 50; i++) {
    const color = colors[(i + 4) % colors.length];
    const fabric = fabrics[(i + 2) % fabrics.length];
    const print = prints[(i + 1) % prints.length];
    const photoId = unsplashPhotoIds[(i + 8) % unsplashPhotoIds.length];
    const name = `${color.name} ${print.replace(' print', '').replace(' weave', '')} ${fabric} Kurti Pajama Set`;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const price = 249900 + (i * 9000); 
    const salePrice = i % 2 === 0 ? Math.round(price * 0.8) : undefined;
    const discount = salePrice ? 20 : undefined;

    products.push({
      _id: `ks-${i}`,
      name,
      slug,
      description: `A complete luxury ${name.toLowerCase()} including matching designer kurti and pajama trousers. Styled with delicate traditional craft for matching grace.`,
      sku: getSKU('KS', i),
      basePrice: price,
      salePrice,
      discount,
      category: { _id: 'c2', name: 'Pajama Sets', slug: 'pajama-sets', order: 2, isActive: true },
      images: [
        { url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&h=800&q=80`, alt: name, isPrimary: true },
        { url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&h=800&q=80&fp-y=0.2&zoom=1.5`, alt: `${name} Detail`, isPrimary: false }
      ],
      variants: sizes.map(size => ({
        size,
        color: color.name,
        colorHex: color.hex,
        stock: 4 + (i % 8),
        sku: `${getSKU('KS', i)}-${size}`
      })),
      fabric,
      occasion: ['Festive', 'Party', 'Wedding'],
      tags: ['kurti-pajama-set', 'set', fabric.toLowerCase(), color.name.toLowerCase()],
      ratingSummary: { average: +(4.3 + (i % 7) * 0.1).toFixed(1), count: 30 + i * 5 },
      isFeatured: i % 9 === 0,
      isNewArrival: i % 6 === 0,
      isBestSeller: i % 7 === 0,
      isTrending: i % 5 === 0,
      status: 'active',
      createdAt: '2025-05-01',
      updatedAt: '2025-05-01'
    });
  }

  return products;
}

export const DEMO_PRODUCTS: Product[] = generateProducts();

export const PRODUCT_GRADIENTS = [
  'linear-gradient(135deg, #ffd6ee 0%, #f0a0cc 100%)',
  'linear-gradient(135deg, #eedcff 0%, #c8a8e8 100%)',
  'linear-gradient(135deg, #c8eaff 0%, #80d0f0 100%)',
  'linear-gradient(135deg, #fbf2fb 0%, #dcc8e0 100%)',
  'linear-gradient(135deg, #ffd6ee 0%, #eedcff 100%)',
];

export const HERO_SLIDES = [
  {
    id: 1,
    title: 'Summer\nEssentials',
    subtitle: 'Breathable fabrics and timeless silhouettes for the season ahead',
    cta: 'Shop Summer',
    link: '/category/daily-wear',
    gradient: 'linear-gradient(160deg, #F5F1EB 0%, #EDE8E0 35%, #D9D0C3 100%)',
    image: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=1920&h=1080&q=80',
    textColor: 'text-soft-black',
  },
  {
    id: 2,
    title: 'Festive\nElegance',
    subtitle: 'Handcrafted luxury for your most cherished celebrations',
    cta: 'Explore Festive',
    link: '/category/festive-wear',
    gradient: 'linear-gradient(160deg, #141414 0%, #1E1E1E 50%, #2A2A2A 100%)',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1920&h=1080&q=80',
    textColor: 'text-ivory',
  },
  {
    id: 3,
    title: 'The New\nCollection',
    subtitle: 'Introducing our latest — where heritage meets contemporary design',
    cta: 'Discover New',
    link: '/new-arrivals',
    gradient: 'linear-gradient(160deg, #4A2028 0%, #5E2C35 50%, #723545 100%)',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1920&h=1080&q=80',
    textColor: 'text-ivory',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Delhi',
    rating: 5,
    text: 'The Chanderi silk kurta is absolutely gorgeous! The quality is outstanding and the fit is perfect. Will definitely be ordering more.',
    product: 'Emerald Green Chanderi Silk Kurta Set',
  },
  {
    id: 2,
    name: 'Ananya Reddy',
    location: 'Hyderabad',
    rating: 5,
    text: 'I wore the Bandhani Anarkali to a wedding and received so many compliments. The fabric drapes beautifully. Love Kurti Pajama!',
    product: 'Royal Blue Bandhani Anarkali Suit',
  },
  {
    id: 3,
    name: 'Meera Patel',
    location: 'Mumbai',
    rating: 4,
    text: 'Fast delivery and beautiful packaging. The Chikankari work is so intricate and the cotton is so comfortable for Mumbai weather.',
    product: 'Ivory Cotton Chikankari Kurta',
  },
  {
    id: 4,
    name: 'Sneha Gupta',
    location: 'Jaipur',
    rating: 5,
    text: 'As someone who loves ethnic fashion, Kurti Pajama has become my go-to brand. The designs are modern yet rooted in tradition.',
    product: 'Mustard Yellow Printed Co-ord Set',
  },
  {
    id: 5,
    name: 'Kavita Singh',
    location: 'Lucknow',
    rating: 5,
    text: 'The velvet suit set for winter was stunning. The embroidery work is exquisite and worth every penny. Highly recommended!',
    product: 'Maroon Velvet Embroidered Suit Set',
  },
];
