import { CartItem } from "./cart.model";
import { Product } from "./product.model";
import { Address, User } from "./user.model";

export interface OrderItem {
    _id: string;
    product: Product;
    quantity: number;
    priceAtOrder: number;
    totalPrice: number;

}

export interface BaseOrder {
    address: Address;
    phone: string;
    notes: string;
}

export interface Order extends BaseOrder {
    _id: string;
    orderNumber: number;
    user: { firstName: string, lastName: string, email: string };
    products: OrderItem[];
    totalPrice: number;
    totalQuantity: number;
    statusHistory: OrderStatus[];
    isSeen?: boolean;
    createdAt: Date;
}


export interface OrderStatus {
    status: string,
    reason: string,
    occurredAt: Date,
    isActive?: boolean,
    isSeen?: boolean
}



export interface OrderIssues {
    outOfStockItems?: CartItem[];
    priceChangedItems?: CartItem[];
    adjustedQuantityItems?: CartItem[];
    validItems?: CartItem[];
}

export interface ApiResponseBase {
    message?: string;
}

export interface OrderValidationResponse extends ApiResponseBase {
    issues?: OrderIssues;
    data?: Order;
}

export interface OrderResponse extends ApiResponseBase {
    data: Order;
}
export interface OrdersResponse extends ApiResponseBase {
    data: Order[];
}
