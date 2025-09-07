import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { Product } from '../../core/models/product.model';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule,CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit{
  constructor(private _productService: ProductService, private _route: ActivatedRoute,private _cartService:CartService) { }
  product!: Product;
  targetAudience!: string;
  category!: string;
  subcategory!: string;
  route!: string;
  quantity = 1;

  ngOnInit(): void {
    this._route.paramMap.subscribe(params => {
      this.targetAudience = params.get('targetAudience')!;
      this.category = params.get('category')!;
      this.subcategory = params.get('subcategory')!;
      this.route = params.get('route')!;
    });

    this._productService.getActiveProductDetails(this.route).subscribe(res => {
      this.product = res.data;
    })
  }

  getImage(img: string) {
    return this._productService.getImageUrl(img);
  }


addToCart(product: Product, qty: number) {
  if (product.stock === 0) return; 

  this._cartService.addToCart(product._id, qty).subscribe({
    next: () => {
      console.log('Added to cart:', product.title, 'x', qty);
    },
    error: err => console.error('Add to cart error:', err)
  });
}

}
