export type Product = {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  image_url?: string | null;
  stock?: number | null;
  category_id?: string | null;
  is_active?: boolean | null;
};

export type Category = {
  id: string;
  name: string;
  slug?: string | null;
};