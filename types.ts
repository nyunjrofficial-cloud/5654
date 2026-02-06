export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  badge?: string;
  discountPrice?: number;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}