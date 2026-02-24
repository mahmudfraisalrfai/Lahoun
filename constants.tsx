
import React from 'react';
import { Plane, Hotel, Globe, Shield, Wifi, MapPin, Sparkles, Zap, CreditCard, Headphones } from 'lucide-react';
import { ServiceItem, Destination, Hotel as HotelType, Article } from './types';

export const WHY_LAHOUN: ServiceItem[] = [
  {
    id: '1',
    title: 'AI-Powered Discovery',
    description: 'Smart recommendations tailored to your unique travel style and preferences.',
    icon: 'sparkles'
  },
  {
    id: '2',
    title: 'Seamless Connectivity',
    description: 'Instant eSIM activation for uninterrupted global roaming in 190+ countries.',
    icon: 'zap'
  },
  {
    id: '3',
    title: 'Exclusive Rates',
    description: 'Access to member-only pricing on luxury stays and premium flight routes.',
    icon: 'credit-card'
  },
  {
    id: '4',
    title: '24/7 Smart Support',
    description: 'Intelligent assistance and concierge services whenever you need them.',
    icon: 'headphones'
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Kyoto, Japan',
    image: 'https://picsum.photos/id/1015/800/600',
    description: 'Ancient temples meet futuristic neon lights.',
    price: 'From $1,200'
  },
  {
    id: '2',
    name: 'Santorini, Greece',
    image: 'https://picsum.photos/id/1016/800/600',
    description: 'Breath-taking sunsets over the Aegean sea.',
    price: 'From $950'
  },
  {
    id: '3',
    name: 'Reykjavik, Iceland',
    image: 'https://picsum.photos/id/1018/800/600',
    description: 'The land of fire and ice awaits your discovery.',
    price: 'From $1,400'
  }
];

export const HOTELS: HotelType[] = [
  {
    id: '1',
    name: 'The Celestial Palace',
    image: 'https://picsum.photos/id/1021/800/600',
    location: 'Dubai, UAE',
    rating: 4.9,
    price: '$450/night'
  },
  {
    id: '2',
    name: 'Neo Tokyo Heights',
    image: 'https://picsum.photos/id/1022/800/600',
    location: 'Tokyo, Japan',
    rating: 4.8,
    price: '$320/night'
  },
  {
    id: '3',
    name: 'Azure Lagoon Resort',
    image: 'https://picsum.photos/id/1023/800/600',
    location: 'Maldives',
    rating: 5.0,
    price: '$780/night'
  },
  {
    id: '4',
    name: 'Silicon Valley Suites',
    image: 'https://picsum.photos/id/1024/800/600',
    location: 'California, USA',
    rating: 4.7,
    price: '$290/night'
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Travel in the Age of AI',
    excerpt: 'How machine learning is redefining the way we discover and book our dream vacations.',
    image: 'https://picsum.photos/id/1031/800/600',
    date: 'Oct 12, 2024'
  },
  {
    id: '2',
    title: '10 Hidden Gems in Europe',
    excerpt: 'Skip the crowds and explore these underrated medieval towns and coastal villages.',
    image: 'https://picsum.photos/id/1032/800/600',
    date: 'Oct 08, 2024'
  },
  {
    id: '3',
    title: 'The Future of eSIM Tech',
    excerpt: 'Why physical SIM cards are becoming obsolete for the modern frequent flyer.',
    image: 'https://picsum.photos/id/1033/800/600',
    date: 'Oct 05, 2024'
  }
];
