import { ContactInfo, NavItem, Product } from "./types";

export const CONTACT_INFO: ContactInfo = {
  address: "Ganga Nagar, Mahananda Para",
  city: "Siliguri",
  state: "West Bengal",
  zip: "734005",
  phone: "919434308958",
  displayPhone: "+91 94343 08958",
  // Google Maps Embed URL for the specific location provided
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.298705332616!2d88.4285!3d26.7025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e44111f7c00001%3A0x800882329302!2sManish%20Tea%20Traders!5e0!3m2!1sen!2sin!4v1715421234567!5m2!1sen!2sin"
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Black CTC Tea (All Grades)",
    category: "CTC",
    description: "Available in OF, BP, BOP, PD, RD and Dust. Strong liquor, perfect for daily consumption and blending. Wholesale sacks available.",
    priceRange: "₹130.00 – ₹320.00",
    imageAlt: "Granular Black CTC Tea Piles",
    badge: "Best Seller"
  },
  {
    id: "p2",
    name: "Rajni Gold",
    category: "Blend",
    description: "A premium CTC blend offering consistent taste and great margin for retailers. Our top-selling packet tea.",
    priceRange: "Contact for Price",
    imageAlt: "Rajni Gold Tea Packet",
    badge: "Premium"
  },
  {
    id: "p3",
    name: "Begam Gold",
    category: "Blend",
    description: "Rich and dark liquor tea sourced from the finest gardens in Dooars. Ideal for families.",
    priceRange: "Contact for Price",
    imageAlt: "Begam Gold Tea Blend"
  },
  {
    id: "p4",
    name: "Saavan Tea",
    category: "CTC",
    description: "Premium CTC tea known for its bold colour and freshness. A favorite for morning tea.",
    priceRange: "Contact for Price",
    imageAlt: "Saavan Tea Cup",
    badge: "New"
  },
  {
    id: "p5",
    name: "Priya Gold",
    category: "Blend",
    description: "An economical yet flavorful blend suitable for tea stalls and daily use.",
    priceRange: "₹130 - ₹220 / kg",
    imageAlt: "Priya Gold Tea"
  },
  {
    id: "p6",
    name: "Nepal High Grown",
    category: "Orthodox",
    description: "Light flavour, smooth taste, and premium quality from Himalayan gardens. For speciality buyers.",
    priceRange: "₹350 - ₹600 / kg",
    imageAlt: "Nepal Tea Leaves"
  },
  {
    id: "p7",
    name: "Tea Dust (Hotel Special)",
    category: "Dust",
    description: "Super strong dust grade tea. Brews quickly with strong liquor, ideal for hotels, canteens & chaiwalas.",
    priceRange: "₹120 - ₹180 / kg",
    imageAlt: "Fine tea dust powder"
  },
  {
    id: "p8",
    name: "Darjeeling Orthodox",
    category: "Orthodox",
    description: "Premium leaf tea with the signature muscatel flavor for refined taste.",
    priceRange: "₹400 - ₹1200 / kg",
    imageAlt: "Long leaf orthodox tea"
  }
];