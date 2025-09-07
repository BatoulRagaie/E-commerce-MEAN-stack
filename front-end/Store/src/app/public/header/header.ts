import { Component, OnInit } from '@angular/core';
import { WebsiteSettingsService } from '../../core/services/website-settings-service';
import { AuthService } from '../../core/services/auth-service';
import { CartService } from '../../core/services/cart-service';
import { ProductService } from '../../core/services/product-service';
import { WebSiteSettings } from '../../core/models/website-settings.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  constructor(
    private _settingsService: WebsiteSettingsService,
    private _authService: AuthService,
    private _cartService: CartService,
    private _productService: ProductService
  ) {}

  ngOnInit(): void {
    this._settingsService.settings$.subscribe(settings => {
      this.settings = settings;
    });

    this._authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
    });

    this._cartService.cartItemsCount$.subscribe(quantity => {
      this.cartQuantity = quantity;
    });

    this._productService.getTargetAudience().subscribe(audiences => {
      this.targetAudiences = audiences.data;

      audiences.data.forEach(audience => {
        this._productService.getCategories(audience).subscribe(categories => {
          this.categoriesMap[audience] = categories.data;

          categories.data.forEach(category => {
            this._productService
              .getSubcategories(audience, category)
              .subscribe(subcategories => {
                if (!this.subcategoriesMap[audience]) {
                  this.subcategoriesMap[audience] = {};
                }
                this.subcategoriesMap[audience][category] = subcategories.data;
              });
          });
        });
      });
    });
  }

  settings: WebSiteSettings | null = null;
  isLoggedIn = false;
  cartQuantity = 0;
  targetAudiences: string[] = [];
  categoriesMap: { [audience: string]: string[] } = {};
  subcategoriesMap: { [audience: string]: { [category: string]: string[] } } = {};
  searchActive = false;
  searchQuery = '';
  searchResults: Product[] = [];

 
  showCartConfirm = false;


  toggleSearch() {
    this.searchActive = !this.searchActive;
    if (!this.searchActive) {
      this.searchQuery = '';
      this.searchResults = [];
    }
  }

  onSearch() {
    if (this.searchQuery.trim().length > 1) {
      this._productService.searchProducts(this.searchQuery).subscribe({
        next: res => {
          this.searchResults = res.data;
        },
        error: err => console.error('Search error:', err)
      });
    } else {
      this.searchResults = [];
    }
  }

  highlightMatch(text: string, query: string): string {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, `<b>$1</b>`);
  }

  handleLoginClick() {
    if (this.cartQuantity > 0) {
      this.showCartConfirm = true;
    } else {
      window.location.href = '/login';
    }
  }

  confirmReplace() {
    this.showCartConfirm = false;
    localStorage.setItem('replaceCart', 'true');
    window.location.href = '/login';
  }

  cancelReplace() {
    this.showCartConfirm = false;
    localStorage.setItem('replaceCart', 'false');
    this._cartService.clearCart().subscribe();
    window.location.href = '/login';
  }

  logout() {
    this._authService.logout();
  }

  getImage(img: string) {
    return this._productService.getImageUrl(img);
  }
}
