import { Component, OnInit } from '@angular/core';
import { CategoriesResponse, Product, ProductsResponse } from '../../core/models/product.model';
import { Testimonial, TestimonialsResponse } from '../../core/models/testimonial.model';
import { ProductService } from '../../core/services/product-service';
import { TestimonialService } from '../../core/services/testimonial-service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { TokenPayload } from '../../core/models/auth.model';
import { WebsiteSettingsService } from '../../core/services/website-settings-service';
import { WebSiteSettings } from '../../core/models/website-settings.model';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  pinnedProducts: Product[] = [];
  testimonials: Testimonial[] = [];
  user: TokenPayload | null = null;
  uploadsURL = environment.uploadsURL;
  heroImage: string = '';
  
  constructor(private _productService: ProductService, private _testimonialService: TestimonialService, private _authService: AuthService,private _settingsService:WebsiteSettingsService) { }

  ngOnInit(): void {
    this.loadPinnedProducts();
    this.loadTestimonials();
    this.getUserData();
    this.loadWebsiteSettings();

  }

  loadWebsiteSettings() {
    this._settingsService.settings$.subscribe({
      next:(res:WebSiteSettings |null) =>{
        this.heroImage = this.getImage(res?.coverUrl||'');
      },
    })
  }

  loadPinnedProducts(): void {
    this._productService.getPinnedProducts().subscribe({
      next: (res: ProductsResponse) => {
        this.pinnedProducts = res.data;
        console.log(res.data);

      },
      error: (err) => console.error('Error fetching pinned products', err)
    });
  }

  loadTestimonials(): void {
    this._testimonialService.getApprovedTestimonials().subscribe({
      next: (res: TestimonialsResponse) => {
        this.testimonials = res.data || [];
      },
      error: (err) => console.error('Error fetching testimonials', err)
    });
  }
  getUserData() {
    this._authService.currentUser$.subscribe({
      next: (res) => {
        this.user = res;
      }
    })
  }
  getImage(img: string) {
    return this._productService.getImageUrl(img);


  }
}
