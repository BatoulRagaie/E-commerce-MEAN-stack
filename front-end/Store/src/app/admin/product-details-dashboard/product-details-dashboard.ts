import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart-service';
import { ProductService } from '../../core/services/product-service';
import { FormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details-dashboard',
  imports: [FormsModule,CurrencyPipe,CommonModule],
  templateUrl: './product-details-dashboard.html',
  styleUrl: './product-details-dashboard.css'
})
export class ProductDetailsDashboard implements OnInit{
  constructor(private _productService: ProductService, private _route: ActivatedRoute,private _cartService:CartService) { }
  product!: Product;
  targetAudience!: string;
  category!: string;
  subcategory!: string;
  route!: string;
 showEditModal = false;
editProduct: Product = { ...this.product };
newImageFile: File | null = null;


  ngOnInit(): void {
    this._route.paramMap.subscribe(params => {
      this.targetAudience = params.get('targetAudience')!;
      this.category = params.get('category')!;
      this.subcategory = params.get('subcategory')!;
      this.route = params.get('route')!;
    });

    this._productService.getProductDetails(this.route).subscribe(res => {
      this.product = res.data;
    })
  }

  getImage(img: string) {
    return this._productService.getImageUrl(img);
  }
openEditModal() {
  this.editProduct = { ...this.product }; 
  this.showEditModal = true;
}
closeEditModal() {
  this.showEditModal = false;
}

onFileSelected(event: any) {
  this.newImageFile = event.target.files[0];
}

updateProduct() {
  const formData = new FormData();
  Object.entries(this.editProduct).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value as any);
    }
  });
  if (this.newImageFile) {
    formData.append('image', this.newImageFile);
  }

  this._productService.UpdateProduct(formData, this.editProduct.route).subscribe({
    next: (res) => {
      this.product = res.data;
      this.closeEditModal();
    },
  });
}

toggleActive(p: Product) {
  if (p.isActive) {
    this._productService.deactivateProduct(p.route).subscribe(res => this.product = res.data);
  } else {
    this._productService.activateProduct(p.route).subscribe(res => this.product = res.data);
  }
}

togglePinned(p: Product) {
  if (p.isPinned) {
    this._productService.unpinProduct(p.route).subscribe(res => this.product = res.data);
  } else {
    this._productService.pinProduct(p.route).subscribe(res => this.product = res.data);
  }
}

toggleDeleted(p: Product) {
  if (p.isDeleted) {
    this._productService.restoreProduct(p.route).subscribe(res => this.product = res.data);
  } else {
    this._productService.softDeleteProduct(p.route).subscribe(res => this.product = res.data);
  }
}




}

