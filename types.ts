
export interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  adults: number;
  children: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  price: string;
}

export interface Hotel {
  id: string;
  name: string;
  image: string;
  location: string;
  rating: number;
  price: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
}
