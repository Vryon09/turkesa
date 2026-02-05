
export interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: 'Breakfast' | 'Main' | 'Dessert' | 'Drinks';
}

export interface NavLink {
  label: string;
  href: string;
}
