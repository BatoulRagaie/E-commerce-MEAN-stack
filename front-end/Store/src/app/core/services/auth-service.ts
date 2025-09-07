import { Injectable } from '@angular/core';
import { RegisterRequest, RegisterResponse, TokenPayload,LoginRequest, LoginResponse } from '../models/auth.model';
import { BehaviorSubject, catchError, Observable, of, switchMap, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { CartService } from './cart-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private _http: HttpClient,private _router:Router ,private _cartService: CartService
  ) {
   
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded) this.currentUserSubject.next(decoded);
    }
  }

  private API = environment.apiURL+'/user';
  private TOKEN_KEY = 'token';
   private currentUserSubject = new BehaviorSubject<TokenPayload | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

   register(data: RegisterRequest): Observable<RegisterResponse> {
    return this._http.post<RegisterResponse>(`${this.API}/register`, data).pipe(
      tap(res => {
        if (res.token) {
          this.handleAuthSuccess(res.token,false);
        }
      })
    );
  }

  login(data: LoginRequest,replaceCart:boolean): Observable<LoginResponse> {
    return this._http.post<LoginResponse>(`${this.API}/login`, data).pipe(
      tap(res => {
        if (res.token) {
          this.handleAuthSuccess(res.token,replaceCart);
        }
      })
    );
  }
  


   logout() {
    localStorage.removeItem(this.TOKEN_KEY);
     this.currentUserSubject.next(null);

    this._router.navigate(['/']);
  }

  storeToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  decodeToken(token: string): TokenPayload | null {
    try {
      const decoded = jwtDecode<TokenPayload>(token);
      if (!decoded) return null;
      if (decoded.exp && Date.now() >= decoded.exp * 1000) return null;
      return decoded;
    } catch {
      return null;
    }
  }

  private handleAuthSuccess(token: string, replaceCart: boolean) {
  this.storeToken(token);
  const decoded = this.decodeToken(token);
  this.currentUserSubject.next(decoded);

  if (replaceCart) {
    this._cartService.mergeGuestCart()
      .pipe(
        catchError(() => of(null)),
        switchMap(() => this._cartService.loadUserCart())
      )
      .subscribe();
  } else {
    
    this._cartService.loadUserCart().subscribe();
  }

  if (decoded?.role === 'admin') this._router.navigate(['/admin']);
  else this._router.navigate(['/']);
}


}
