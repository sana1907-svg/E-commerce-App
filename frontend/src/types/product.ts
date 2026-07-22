export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string ;
  category_id: string | null;
  created_at: string;
}

export interface CreateProduct {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
  image: File;
}

export interface UpdateProduct {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
  image?: File;
}