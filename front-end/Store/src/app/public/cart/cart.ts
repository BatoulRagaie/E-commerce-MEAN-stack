import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart-service';
import { CartIssues, CartItem, CartValidationResponse, Cart as UserCart } from '../../core/models/cart.model';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProductService } from '../../core/services/product-service';
import { AuthService } from '../../core/services/auth-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  constructor(private _cartService: CartService, private _productService: ProductService, private _authService: AuthService, private _router: Router) { }
  cart: CartValidationResponse | null = null;
  cartToOrder: CartValidationResponse | null = null;
  showLoginModal = false;
  isLoggedIn = false;

  ngOnInit(): void {
    this._cartService.loadUserCart().subscribe(res => {
      this.cart = res;
    })
    this._cartService.cart$.subscribe(res => { this.cart = res; })
    this._authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
    });
  }

  clearCart() {
    this._cartService.clearCart().subscribe(res => {
      if (this.cart) {
        this.cart.cart = res.cart.products;
        this.cart.totalPrice = res.cart.totalPrice;
        this.cart.totalQuantity = res.cart.totalQuantity;
        this.cart.issues = res.issues;
      }
    });
  }
  deleteItem(itemId: string) {
    this._cartService.deleteItem(itemId).subscribe(res => {
      if (this.cart) {
        this.cart.cart = res.cart.products;
        this.cart.totalPrice = res.cart.totalPrice;
        this.cart.totalQuantity = res.cart.totalQuantity;
        this.cart.issues = res.issues;
      }
    });
  }
  incrementQuantity(itemId: string) {
    this._cartService.incrementQuantity(itemId).subscribe(res => {
      if (this.cart) {
        this.cart.cart = res.cart.products;
        this.cart.totalPrice = res.cart.totalPrice;
        this.cart.totalQuantity = res.cart.totalQuantity;
        this.cart.issues = res.issues;
      }
    });
  }
  decrementQuantity(itemId: string) {
    this._cartService.decrementQuantity(itemId).subscribe(res => {
      if (this.cart) {
        this.cart.cart = res.cart.products;
        this.cart.totalPrice = res.cart.totalPrice;
        this.cart.totalQuantity = res.cart.totalQuantity;
        this.cart.issues = res.issues;
      }
    });
  }
  checkoutCart() {
    this._cartService.checkoutCart().subscribe(res => {
      this.cartToOrder = res;
    });
  }

  restoreToCart(productId: string, productQuantity: number) {
    this._cartService.addToCart(productId, productQuantity).subscribe(res => {
      if (this.cart) {
        this.cart.cart = res.cart.products;
        this.cart.totalPrice = res.cart.totalPrice;
        this.cart.totalQuantity = res.cart.totalQuantity;
        this.cart.issues = res.issues;
      }
    });
  }
  getImage(img: string) {
    return this._productService.getImageUrl(img);
  }



  onCheckoutClick() {
    if (this.isLoggedIn) {
      this.checkoutCart();
      this._router.navigate(['/user/checkout'], { queryParams: this.cartToOrder });
    } else {
      this.showLoginModal = true;
    }
  }

  confirmLogin() {
    localStorage.setItem('replaceCart', 'true');
    window.location.href = '/login';
  }

  cancelLogin() {
    this.showLoginModal = false;
  }


}
