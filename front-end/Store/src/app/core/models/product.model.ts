export interface Product{
     _id: string;
    title: string;
    imgURL: string;
    description: string;
    price: number|null;
    stock: number;
    targetAudience: string;     
    category: string;    
    subcategory: string;                   
    route: string;
    isActive: boolean;
    isPinned: boolean;
    isDeleted?: boolean;
}

export interface ProductResponse{
    message: string;
    data:Product;
}
export interface ProductsResponse{
    message: string;
    data:Product[];
}
export interface CategoriesResponse{
    message: string;
    data:string[];
}

export interface ProductsFilter{
  targetAudience?: string | null;
  category?: string | null;
  subcategory?: string | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  search?: string | null;
  };
