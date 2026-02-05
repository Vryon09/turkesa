
import { MenuItem, NavLink } from './types';

export const BUSINESS_INFO = {
  name: 'Turkesa',
  tagline: 'A Serene Escape in Tanay',
  description: 'Turkesa is a serene escape where guests can enjoy delicious Filipino-western food while connecting with nature and each other.',
  address: 'H9FC+6Q9, Marikina-Infanta Hwy, Tanay, Rizal',
  rating: 4.3,
  hours: 'Monday – Sunday: 6 AM – 9 PM',
  email: 'turkesa.ph@gmail.com',
  facebook: 'https://www.facebook.com/turkesa.ph/',
  instagram: 'https://www.instagram.com/turkesa.ph?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    name: 'Tapa Turkesa',
    description: 'Home-style marinated beef served with garlic rice and egg.',
    price: '₱280',
    category: 'Breakfast'
  },
  {
    name: 'Tanay Carbonara',
    description: 'Creamy white sauce with local herbs and crispy bacon.',
    price: '₱350',
    category: 'Main'
  },
  {
    name: 'Grilled Pork Belly',
    description: 'Filipino-style BBQ with a western smoky twist.',
    price: '₱420',
    category: 'Main'
  },
  {
    name: 'Fresh Mango Shake',
    description: 'Sweet, local mangoes blended to perfection.',
    price: '₱120',
    category: 'Drinks'
  },
  {
    name: 'Native Brew Coffee',
    description: 'Premium beans sourced from the Rizal mountains.',
    price: '₱110',
    category: 'Drinks'
  },
  {
    name: 'Halo-Halo Turkesa',
    description: 'A luxurious take on the classic Filipino cold dessert.',
    price: '₱180',
    category: 'Dessert'
  },
];
