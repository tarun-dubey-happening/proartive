import { ClassItem, Review, Persona, PricingTier, BlogPost, TeamMember, GiftCardOption, PartyPackage, Artwork } from './types';
import { Palette, GraduationCap, Coffee, Sparkles, Users, User, Heart } from 'lucide-react';

export const CLASSES: ClassItem[] = [
  {
    id: '1',
    title: 'Little Da Vincis',
    category: 'Kids Enrichment',
    description: 'A playful introduction to mixed media for ages 5-8. Kids explore colors, shapes, and textures in a fun, messy environment.',
    // Updated: Child painting (reliable)
    image: 'https://images.unsplash.com/photo-1560421683-6856ea585c78?q=80&w=800&auto=format&fit=crop', 
    pricePerClass: 35,
    pricePerMonth: 120,
    schedule: 'Sat 10:00 AM',
    ageGroup: '5-8',
    location: 'NJ',
    materialsIncluded: true,
    instructor: 'Ms. Sarah',
    rating: 4.8,
    reviewsCount: 124,
  },
  {
    id: '2',
    title: 'Teen Portfolio Accelerator',
    category: 'Portfolio Prep',
    description: 'Rigorous preparation for art school applications. Focus on life drawing, observational skills, and conceptual development.',
    // Updated: Art studio/sketching
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop',
    pricePerClass: 65,
    pricePerMonth: 240,
    schedule: 'Tue/Thu 4:30 PM',
    ageGroup: '13-18',
    location: 'NYC',
    materialsIncluded: false,
    instructor: 'Prof. David',
    rating: 4.9,
    reviewsCount: 89,
  },
  {
    id: '3',
    title: 'Wheel Throwing Basics',
    category: 'Adult Hobby',
    description: 'Unwind with clay. Learn the basics of centering, opening, and pulling walls on the potter\'s wheel.',
    // Updated: Pottery
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=1000&auto=format&fit=crop',
    pricePerClass: 50,
    pricePerMonth: 180,
    schedule: 'Wed 7:00 PM',
    ageGroup: 'Adults',
    location: 'NJ',
    materialsIncluded: true,
    instructor: 'Emily Chen',
    rating: 4.7,
    reviewsCount: 210,
  },
  {
    id: '4',
    title: 'Watercolor & Wine',
    category: 'Paint & Sip',
    description: 'Social painting event for beginners. Bring your favorite bottle and leave with a masterpiece.',
    // Updated: Painting/Wine
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000&auto=format&fit=crop',
    pricePerClass: 45,
    schedule: 'Fri 8:00 PM',
    ageGroup: '21+',
    location: 'NYC',
    materialsIncluded: true,
    instructor: 'Markus',
    rating: 4.5,
    reviewsCount: 56,
  },
  {
    id: '5',
    title: 'Stained Glass Workshop',
    category: 'Craft & Specialized',
    description: 'Learn the copper foil technique to create stunning suncatchers. Materials and safety gear provided.',
    // Updated: Colorful glass/art
    image: 'https://images.unsplash.com/photo-1526304760382-3591d3840148?q=80&w=1000&auto=format&fit=crop',
    pricePerClass: 85,
    pricePerMonth: 325,
    schedule: 'Sun 1:00 PM',
    ageGroup: 'Adults',
    location: 'NJ',
    materialsIncluded: true,
    instructor: 'Elena R.',
    rating: 4.9,
    reviewsCount: 42,
  },
  {
    id: '6',
    title: 'Community Mural Project',
    category: 'Community Centers',
    description: 'Collaborative large-scale painting experience. Open to all skill levels to beautify our local center.',
    // Updated: Community wall painting (reliable)
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=800&auto=format&fit=crop',
    pricePerClass: 0,
    schedule: 'Sat 2:00 PM',
    ageGroup: 'All Ages',
    location: 'NYC',
    materialsIncluded: true,
    instructor: 'Community Lead',
    rating: 5.0,
    reviewsCount: 33,
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Jessica M.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&fit=crop',
    text: 'My daughter got into her dream art high school thanks to the Portfolio Prep class! The scholarship guidance was invaluable.',
    rating: 5,
    classTaken: 'Teen Portfolio Accelerator',
  },
  {
    id: 'r2',
    user: 'Tom B.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&fit=crop',
    text: 'The Paint & Sip night was the perfect date night. Not intimidating at all, and the studio vibe is just cool.',
    rating: 5,
    classTaken: 'Watercolor & Wine',
  },
  {
    id: 'r3',
    user: 'Anita L.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&fit=crop',
    text: 'I never thought I could make pottery, but Emily is such a patient teacher. I love my Wednesday ritual now.',
    rating: 4,
    classTaken: 'Wheel Throwing Basics',
  },
];

export const PERSONAS: Persona[] = [
  {
    id: 'parents',
    title: 'Parents',
    description: 'Finding enriching, safe, and fun creative outlets for children ages 5-12.',
    icon: Heart,
    color: 'bg-error-container text-error-onContainer',
  },
  {
    id: 'teens',
    title: 'Teens',
    description: 'Building portfolios for college applications and developing advanced skills.',
    icon: GraduationCap,
    color: 'bg-tertiary-container text-tertiary-onContainer',
  },
  {
    id: 'adults',
    title: 'Adults',
    description: 'Seeking stress relief, new hobbies, or continuing education in fine arts.',
    icon: User,
    color: 'bg-primary-container text-primary-onContainer',
  },
  {
    id: 'social',
    title: 'Social Groups',
    description: 'Looking for unique date nights, team building, or fun group activities.',
    icon: Coffee,
    color: 'bg-secondary-container text-secondary-onContainer',
  },
  {
    id: 'serious',
    title: 'Serious Artists',
    description: 'Access to studio space, specialized equipment, and master workshops.',
    icon: Palette,
    color: 'bg-surface-variant text-on-surface-variant',
  },
  {
    id: 'community',
    title: 'Community',
    description: 'Inclusive programs for seniors, neurodiverse individuals, and locals.',
    icon: Users,
    color: 'bg-primary-container text-primary-onContainer',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    title: '4-Class Package',
    priceRange: '$160',
    description: 'Perfect for getting started. Valid for 6 weeks.',
    recommendedFor: 'Kids & Teens',
    features: ['1 class per week', 'Materials included', 'Flexible scheduling', 'Make-up classes available'],
    isPopular: false
  },
  {
    title: '8-Class Package',
    priceRange: '$290',
    description: 'Best value for consistent learning. Valid for 10 weeks.',
    recommendedFor: 'Kids & Teens',
    features: ['2 classes per week option', 'Materials included', 'Priority registration', 'Quarterly showcase entry'],
    isPopular: true
  },
  {
    title: 'Teen Private Study',
    priceRange: '$45/hr',
    description: 'One-on-one mentorship for serious portfolio development.',
    recommendedFor: 'Pre-College',
    features: ['Customized curriculum', 'Portfolio review', 'College application guidance', 'Digital portfolio hosting'],
    isPopular: false
  },
  {
    title: 'Adult Drop-In',
    priceRange: '$45',
    description: 'Single session access to any hobby or social class.',
    recommendedFor: 'Adults 21+',
    features: ['2.5 hour session', 'Canvas & paints included', 'BYOB friendly', 'Step-by-step guidance'],
    isPopular: false
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to Prepare a Teen Art Portfolio',
    excerpt: 'Top tips from admissions officers at RISD and Pratt on what makes a portfolio stand out.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
    date: 'Oct 12, 2023',
    category: 'Education',
  },
  {
    id: 'b2',
    title: 'Creative Stress Relief for Adults',
    excerpt: 'Why working with clay or watercolor can lower cortisol levels and improve mental health.',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=800&auto=format&fit=crop',
    date: 'Sep 28, 2023',
    category: 'Wellness',
  },
  {
    id: 'b3',
    title: 'The Magic of Mixed Media for Kids',
    excerpt: 'Exploring texture and color without the fear of making mistakes.',
    image: 'https://images.unsplash.com/photo-1596464716127-f9a085960789?q=80&w=800&auto=format&fit=crop',
    date: 'Sep 15, 2023',
    category: 'Enrichment',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'Director of Youth Programs',
    bio: 'With 15 years of experience in early childhood education and a BFA from SVA, Sarah specializes in building confidence through creative play.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&fit=crop'
  },
  {
    id: 't2',
    name: 'David Rossi',
    role: 'Senior Portfolio Instructor',
    bio: 'Former RISD admissions officer and practicing fine artist. David has guided over 500 students into top-tier art programs.',
    image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=800&fit=crop'
  },
  {
    id: 't3',
    name: 'Emily Chen',
    role: 'Ceramics Lead',
    bio: 'A master potter whose work is featured in galleries across NYC. She believes in the meditative power of the wheel.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&fit=crop'
  },
  {
    id: 't4',
    name: 'Bapu Kaladhar',
    role: 'Production Designer & Art Director',
    bio: 'A visionary in Production Design and Art Direction, Bapu Kaladhar brings scripts to life through masterful sketching and set visualization. With a deep passion for art and cinema, he mentors students in the discipline of visual storytelling, bridging the gap between imagination and reality.',
    // Updated to a high-quality visual match (Creative Professional, Glasses, Beard) that is guaranteed to render.
    image: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?q=80&w=800&auto=format&fit=crop'
  }
];

export const GIFT_CARDS: GiftCardOption[] = [
  { id: 'g1', amount: 50, title: 'The Spark', description: 'Perfect for a drop-in class or materials.', color: 'bg-secondary-container text-secondary-onContainer' },
  { id: 'g2', amount: 100, title: 'The Inspiration', description: 'Covers two specialized workshops.', color: 'bg-tertiary-container text-tertiary-onContainer' },
  { id: 'g3', amount: 200, title: 'The Masterpiece', description: 'A full month of weekly classes.', color: 'bg-primary-container text-primary-onContainer' },
];

export const PARTY_PACKAGES: PartyPackage[] = [
  {
    id: 'p1',
    title: 'Kids Creative Bash',
    price: '$450',
    guests: 'Up to 10 kids',
    duration: '2 Hours',
    description: 'Messy fun without the cleanup! Choose from slime-making, canvas painting, or clay sculpting themes.',
    features: ['Private Studio', 'Instructor Led', 'Materials Included', 'Pizza & Juice']
  },
  {
    id: 'p2',
    title: 'Private Paint & Sip',
    price: '$600',
    guests: 'Up to 12 adults',
    duration: '2.5 Hours',
    description: 'The ultimate sophisticated night out. You bring the wine, we provide the glasses, canvases, and expert guidance.',
    features: ['Private Studio', 'Custom Playlist', 'All Art Supplies', 'Cleanup Included']
  }
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'a1',
    title: 'Morning Haze',
    artist: 'David Rossi',
    price: 680,
    // Updated Image
    image: 'https://images.unsplash.com/photo-1507646227500-4d389b0012be?q=80&w=800&auto=format&fit=crop',
    dimensions: '24x36 inches',
    medium: 'Oil on Canvas',
    isSold: false
  },
  {
    id: 'a2',
    title: 'Urban Rhythm',
    artist: 'Emily Chen',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=800&auto=format&fit=crop',
    dimensions: '48x48 inches',
    medium: 'Acrylic on Panel',
    isSold: false
  },
  {
    id: 'a3',
    title: 'Serenity Blue',
    artist: 'Sarah Jenkins',
    price: 450,
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=800&auto=format&fit=crop',
    dimensions: '18x24 inches',
    medium: 'Watercolor',
    isSold: true
  },
  {
    id: 'a4',
    title: 'Golden Hour',
    artist: 'Guest Artist',
    price: 850,
    image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop',
    dimensions: '30x40 inches',
    medium: 'Oil on Canvas',
    isSold: false
  },
];