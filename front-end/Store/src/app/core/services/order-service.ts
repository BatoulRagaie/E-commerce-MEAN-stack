import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { PaginatedResult } from '../models/pagination.model';
import { BaseOrder, Order, OrderResponse, OrdersResponse, OrderStatus, OrderValidationResponse } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private _http: HttpClient) { }
  API = environment.apiURL + '/order';
  AdminAPI = this.API + '/admin';
  
  getOrders(params: any): Observable<PaginatedResult<Order>> {
    return this._http.get<PaginatedResult<Order>>(this.AdminAPI + '/orders', {params});
  }
  getUnseenOrders(): Observable<OrdersResponse> {
    return this._http.get<OrdersResponse>(this.AdminAPI + '/unseenOrders');
  }
  getOrderDetails(orderNumber: string): Observable<OrderResponse> {
    return this._http.get<OrderResponse>(this.AdminAPI + `/order/${orderNumber}`);
  }
  changeOrderStatus(orderNumber: string, status: OrderStatus): Observable<OrderResponse> {
    return this._http.put<OrderResponse>(this.AdminAPI + `/changeStatus/${orderNumber}`, status);
  }
  markOrderAsSeen(orderNumber: string): Observable<OrderResponse> {
    return this._http.get<OrderResponse>(this.AdminAPI + `/markAsSeen/${orderNumber}`);
  }

  placeOrder(data: BaseOrder): Observable<OrderValidationResponse> {
    return this._http.post<OrderValidationResponse>(this.API + `/placeOrder`, data);

  }
  getUserOrders(): Observable<OrdersResponse> {
    return this._http.get<OrdersResponse>(this.API + `/myOrders`);

  }
  getUserOrderDetails(orderNumber: string): Observable<OrderResponse> {
    return this._http.get<OrderResponse>(this.API + `/${orderNumber}`);

  }
  getUnseenStatus(): Observable<OrdersResponse> {
    return this._http.get<OrdersResponse>(this.API + `/unseenOrderStatus`);

  }
  markStatusAsSeen(orderNumber: string): Observable<OrderResponse> {
    return this._http.get<OrderResponse>(this.API + `/markAsSeen/${orderNumber}`);
  }
  cancelOrder(orderNumber: string, cancelationReason: string) {
    return this._http.put<OrderResponse>(this.API + `/cancel/${orderNumber}`, cancelationReason);
  }



}
