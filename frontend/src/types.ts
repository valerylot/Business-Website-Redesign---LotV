export type Categories =
  | "Food"
  | "Carne"
  | "Drinks"



export interface Category {
  id: number;
  name: string;
}


export interface Restaurant {
  id: number;
  name: string;
  tagline: string;
  contactLink: string;
  description: string;
  hours: string;
  days: string;
  phone: string;
  address: string;
  footerTagline: string;
}


export interface Menu {
  id: number;
  name: string;
  category_Id: number;
}