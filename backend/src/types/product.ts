export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string | null;
  category_id: string | null;
  created_at: Date;
}

export interface CreateProductDTO {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
}

export interface UpdateProductDTO {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
}