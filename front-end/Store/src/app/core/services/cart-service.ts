import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Cart, CartResponse, CartValidationResponse } from '../models/cart.model';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private _http: HttpClient) { }
  API = environment.apiURL + '/cart';

  private cartSubject = new BehaviorSubject<CartValidationResponse | null>(null);
  cart$ = this.cartSubject.asObservable();

  createCart():Observable<any> {
     return this._http.get<any>(this.API+'/create',{ withCredentials: true });
  }

  loadUserCart(): Observable<CartValidationResponse> {
    return this._http.get<CartValidationResponse>(this.API+'/mycart',{ withCredentials: true }).pipe(
      tap(cart => this.cartSubject.next(cart))
    );
  }
  
  get cartItemsCount$() {
    return this.cartSubject.pipe(
      map(res => res?.totalQuantity ?? 0)
    );
  }

  checkoutCart(): Observable<CartValidationResponse> {
    return this._http.get<CartValidationResponse>(this.API + '/checkout');
  }
  mergeGuestCart(): Observable<CartResponse> {
    return this._http.get<CartResponse>(this.API + '/merge', { withCredentials: true })
    .pipe(
      tap(res => {
        if (res.cart) {
          this.cartSubject.next({cart: res.cart.products,
            totalPrice: res.cart.totalPrice,
            totalQuantity: res.cart.totalQuantity,
            issues: res.issues}); 
        }
      })
    );
}
  clearCart(): Observable<CartResponse> {
    return this._http.delete<CartResponse>(this.API + '/clear', { withCredentials: true })
    .pipe(
      tap(res => {
        if (res.cart) {
          this.cartSubject.next({cart: res.cart.products,
            totalPrice: res.cart.totalPrice,
            totalQuantity: res.cart.totalQuantity,
            issues: res.issues}); 
        }
      })
    );
}
  deleteItem(itemId: String): Observable<CartResponse> {
    return this._http.delete<CartResponse>(this.API + `/delete/${itemId}`, { withCredentials: true })
    .pipe(
      tap(res => {
        if (res.cart) {
          this.cartSubject.next({cart: res.cart.products,
            totalPrice: res.cart.totalPrice,
            totalQuantity: res.cart.totalQuantity,
            issues: res.issues}); 
        }
      })
    );
}
  addToCart(productId: string, productQuantity: number): Observable<CartResponse> {
    return this._http.post<CartResponse>(this.API + '/add', { productId, productQuantity }, { withCredentials: true })
    .pipe(
      tap(res => {
        if (res.cart) {
          this.cartSubject.next({cart: res.cart.products,
            totalPrice: res.cart.totalPrice,
            totalQuantity: res.cart.totalQuantity,
            issues: res.issues}); 
        }
      })
    );
}
  incrementQuantity(itemId: string): Observable<CartResponse> {
  return this._http.get<CartResponse>(this.API + `/increment/${itemId}`, { withCredentials: true }).pipe(
    tap(res => {
      if (res.cart) {
        this.cartSubject.next({cart: res.cart.products,
            totalPrice: res.cart.totalPrice,
            totalQuantity: res.cart.totalQuantity,
            issues: res.issues}); 
      }
    })
  );
}

decrementQuantity(itemId: string): Observable<CartResponse> {
  return this._http.get<CartResponse>(this.API + `/decrement/${itemId}`, { withCredentials: true }).pipe(
    tap(res => {
      if (res.cart) {
        this.cartSubject.next({cart: res.cart.products,
            totalPrice: res.cart.totalPrice,
            totalQuantity: res.cart.totalQuantity,
            issues: res.issues}); 
      }
    })
  );
}


  resetLocalCart() {
    this.cartSubject.next(null);
  }

}
