import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { CategoriesResponse, Product, ProductsFilter } from '../../core/models/product.model';
import { Router, RouterLink } from '@angular/router';
import { PaginatedResult } from '../../core/models/pagination.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './products-dashboard.html',
  styleUrl: './products-dashboard.css'
})
export class ProductsDashboard implements OnInit {
  constructor(
    private _productService: ProductService,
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

  showAddModal = false;
  newProduct: Partial<Product> = {
    title: '',
    price: 0,
    stock: 0,
    category: '',
    subcategory: '',
    targetAudience: '',
    route: '',
    description: '',
    isActive: true,
    isPinned: false
  };
  newImageFile: File | null = null;
  errorMessage: string | null = null;

  ngOnInit(): void {
    this.getAudiences();
    this.getProducts();
  }

  getProducts() {
    this._productService
      .getProducts(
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
      .getProducts(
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

  goToDetails(product: Product) {
    this.router.navigate([
      `/admin/${product.targetAudience}/${product.category}/${product.subcategory}/${product.route}`
    ]);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.page = page;
      this.getProducts();
    }
  }

  openAddModal() {
    this.showAddModal = true;
    this.errorMessage = null;
    this.newProduct = {
      title: '',
      price: null,
      stock: 0,
      category: '',
      subcategory: '',
      targetAudience: '',
      route: '',
      description: '',
      isActive: true,
      isPinned: false
    };
    this.newImageFile = null;
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.newImageFile = event.target.files[0];
    }
  }

  onTitleChange() {
    if (this.newProduct.title) {
      this.newProduct.route = this.newProduct.title.trim().toLowerCase().replace(/\s+/g, '-');
    }
  }

  saveProduct() {
    if (!this.newProduct.title || !this.newProduct.price || !this.newImageFile) {
      alert('Please fill all required fields and upload an image');
      return;
    }

    const formData = new FormData();
    formData.append('title', this.newProduct.title!);
    formData.append('price', String(this.newProduct.price));
    formData.append('stock', String(this.newProduct.stock || 0));
    formData.append('category', this.newProduct.category || '');
    formData.append('subcategory', this.newProduct.subcategory || '');
    formData.append('targetAudience', this.newProduct.targetAudience || '');
    formData.append('route', this.newProduct.route || '');
    formData.append('description', this.newProduct.description || '');
    formData.append('isActive', String(this.newProduct.isActive));
    formData.append('isPinned', String(this.newProduct.isPinned));
    formData.append('image', this.newImageFile);

    this._productService.addProduct(formData).subscribe({
      next: () => {
        this.getProducts();
        this.closeAddModal();
      },
      error: (err) => {
        if (err.error?.message?.includes('route')) {
          this.errorMessage = 'Route already exists. Please modify it.';
        } else {
          this.errorMessage = 'Error saving product. Please try again.';
        }
        console.error('Error saving product:', err);
      }
    });
  }
}
