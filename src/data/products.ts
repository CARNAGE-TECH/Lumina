import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Oversized Wool Blazer',
    category: 'women',
    price: 285,
    originalPrice: 380,
    images: [
      'https://images.unsplash.com/photo-1645956604420-b937658aa8d2?q=80&w=464&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1619470149201-63960dec27cf?q=80&w=687&auto=format&fit=crop'
    ],
    description: 'A refined oversized blazer crafted from premium wool blend. Timeless silhouette designed to transcend seasons.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Black', 'Camel'],
    isNew: true,
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Silk Slip Dress',
    category: 'women',
    price: 195,
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80&fit=crop'
    ],
    description: 'Effortless silk slip dress with a fluid drape. Wear alone or layered for a versatile wardrobe essential.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Black', 'Dusty Rose'],
    isBestseller: true,
    rating: 4.9,
    reviews: 89
  },
  {
    id: '3',
    name: 'Tailored Trench Coat',
    category: 'women',
    price: 420,
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&fit=crop',
      'https://images.unsplash.com/photo-1716004359663-cff7ad895955?q=80&w=687&auto=format&fit=crop'
    ],
    description: 'A classic trench coat reimagined with modern tailoring. Water-resistant cotton gabardine with refined detailing.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Camel', 'Black'],
    isNew: true,
    rating: 4.7,
    reviews: 56
  },
  {
    id: '4',
    name: 'Cashmere Ribbed Sweater',
    category: 'women',
    price: 165,
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80&fit=crop',
      'https://images.unsplash.com/photo-1687275155477-b19c176ce9d8?q=80&w=764&auto=format&fit=crop'
    ],
    description: 'Pure cashmere ribbed sweater with a relaxed fit. Unparalleled softness for everyday luxury.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Oatmeal', 'Black', 'Navy'],
    isBestseller: true,
    rating: 4.9,
    reviews: 201
  },
  {
    id: '5',
    name: 'Slim Fit Linen Shirt',
    category: 'men',
    price: 120,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80&fit=crop',
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=800&q=80&fit=crop'
    ],
    description: 'Crisp linen shirt with a slim contemporary fit. Breathable and refined for warm weather dressing.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Ecru', 'Light Blue'],
    isNew: true,
    rating: 4.6,
    reviews: 78
  },
  {
    id: '6',
    name: 'Merino Wool Turtleneck',
    category: 'men',
    price: 145,
    images: [
      'https://images.unsplash.com/photo-1610901157620-340856d0a50f?q=80&w=765&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1686704814231-ef0474eea7f7?q=80&w=687&auto=format&fit=crop'
    ],
    description: 'Superfine merino wool turtleneck. A wardrobe cornerstone with exceptional softness and versatility.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Charcoal', 'Camel', 'Navy'],
    isBestseller: true,
    rating: 4.8,
    reviews: 143
  },
  {
    id: '7',
    name: 'Structured Leather Tote',
    category: 'accessories',
    price: 340,
    images: [
      'https://images.unsplash.com/photo-1746880223690-359948154c53?q=80&w=765&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624687943971-e86af76d57de?q=80&w=687&auto=format&fit=crop'
    ],
    description: 'Full-grain leather tote with clean architectural lines. Spacious interior with refined brass hardware.',
    sizes: ['One Size'],
    colors: ['Black', 'Tan', 'Burgundy'],
    isNew: true,
    rating: 4.9,
    reviews: 67
  },
  {
    id: '8',
    name: 'Minimalist Gold Watch',
    category: 'accessories',
    price: 295,
    images: [
      'https://images.unsplash.com/photo-1694442139405-28866401a322?q=80&w=687&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1730757679771-b53e798846cf?q=80&w=1974&auto=format&fit=crop'
    ],
    description: 'Swiss-inspired minimalist timepiece with a slim profile. Sapphire crystal glass and genuine leather strap.',
    sizes: ['One Size'],
    colors: ['Gold/Black', 'Gold/Brown', 'Silver/Black'],
    isBestseller: true,
    rating: 4.7,
    reviews: 92
  }
];

export const reviews = [
  {
    id: '1',
    name: 'Sophia Laurent',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&fit=crop&face',
    rating: 5,
    text: 'The quality is absolutely exceptional. I purchased the wool blazer and it exceeded every expectation. The craftsmanship is evident in every detail.',
    date: 'March 2026'
  },
  {
    id: '2',
    name: 'James Whitfield',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&fit=crop&face',
    rating: 5,
    text: 'LUMINA has completely elevated my wardrobe. The merino turtleneck is the softest piece of clothing I own. Worth every penny.',
    date: 'April 2026'
  },
  {
    id: '3',
    name: 'Elena Marchetti',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&fit=crop&face',
    rating: 5,
    text: 'Timeless pieces that actually last. I have been shopping with LUMINA for two years and the quality never disappoints.',
    date: 'May 2026'
  }
];