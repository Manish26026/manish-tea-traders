export interface Product {
  id: string;
  name: string;
  category: 'CTC' | 'Blend' | 'Orthodox' | 'Dust' | 'Green';
  description: string;
  priceRange: string;
  imageAlt: string;
  badge?: string; // e.g., "Best Seller", "New"
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  displayPhone: string;
  city: string;
  state: string;
  zip: string;
  mapEmbedUrl: string;
}