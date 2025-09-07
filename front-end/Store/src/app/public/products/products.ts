import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { CategoriesResponse, Product, ProductsFilter } from '../../core/models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginatedResult } from '../../core/models/pagination.model';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products implements OnInit {
  constructor(
    private _productService: ProductService,
    private _cartService: CartService,
    private router: Router
  ) {}

  products: Product[] = [];
  audiences: string[] = [];

  showSort = false;

  filter: ProductsFilter = {
    targetAudience: null,
    category: null,
    subcategory: null,
    minPrice: null,
    maxPrice: null,
    search: null
  };

  totalPages = 0;
  page = 1;
  limit = 12;
  sortby = 'createdAt';
  order: 'asc' | 'desc' = 'desc';

  ngOnInit(): void {
    this.getAudiences();
    this.getProducts();
  }

  getProducts() {
    this._productService
      .getActiveProducts(
        this.filter,
        this.sortby,
        this.order,
        this.page.toString(),
        this.limit.toString()
      )
      .subscribe((res: PaginatedResult<Product>) => {
        this.products = res.result || [];
        this.totalPages = res.totalPages;   
      });
  }

  getAudiences() {
    this._productService.getTargetAudience().subscribe((res: CategoriesResponse) => {
      this.audiences = res.data;
    });
  }

  selectAudience(audience: string | null) {
    this.filter.targetAudience = audience;
    this.page = 1;
    this.applyFilters();
  }

  applyFilters() {
    this.page = 1;
    this._productService
      .getActiveProducts(
        this.filter,
        this.sortby,
        this.order,
        this.page.toString(),
        this.limit.toString()
      )
      .subscribe((res: PaginatedResult<Product>) => {
        this.products = res?.result || [];
        this.totalPages = res.totalPages;
      });
  }

  setSort(field: string, order: 'asc' | 'desc') {
    this.sortby = field;
    this.order = order;
    this.applyFilters();
  }

  getSortLabel(field: string, order: string): string {
    const labels: any = {
      'createdAt-desc': 'Latest',
      'createdAt-asc': 'Oldest',
      'price-asc': 'Lowest Price',
      'price-desc': 'Highest Price',
      'title-asc': 'A - Z',
      'title-desc': 'Z - A'
    };
    return labels[`${field}-${order}`] || 'Sort';
  }

  getImage(img: string) {
    return this._productService.getImageUrl(img);
  }

  
  addToCart(product: Product) {
    this._cartService.addToCart(product._id, 1).subscribe(res=>console.log(res)
    );
    
  }

  goToDetails(product: Product) {
    this.router.navigate([`/${product.targetAudience}/${product.category}/${product.subcategory}/${product.route}`]);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.page = page;
      this.getProducts();
    }
  }
}
