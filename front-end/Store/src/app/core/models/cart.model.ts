import { Product } from "./product.model";

export interface CartItem{
     _id: string;
    product: Product;
    quantity:number;
    lastSeenPrice: number;
    totalPrice: number;
    isPriceChanged:boolean;
}

export interface Cart{
     _id: string;
    owner: string;
    products: CartItem[];
    totalPrice: number;
    totalQuantity: number;
}

export interface CartIssues {
  outOfStockItems?: CartItem[];
  priceChangedItems?: CartItem[];
  adjustedQuantityItems?: CartItem[];
  isLessThanStock?: boolean;
  isLTStock?: boolean;
  isLteThree?: boolean;
  isOutOfStock?: boolean;
}

export interface ApiResponseBase {
  message?: string;
}

export interface CartValidationResponse extends ApiResponseBase {
  cart: CartItem[];
  totalPrice: number;
  totalQuantity: number;
  issues?: CartIssues;
}

export interface CartResponse extends ApiResponseBase {
  cart: Cart;
  issues?: CartIssues;
}

