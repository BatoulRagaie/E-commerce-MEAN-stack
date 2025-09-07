import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WebsiteSettingsService } from './core/services/website-settings-service';
import { Header } from './public/header/header';
import { Footer } from './public/footer/footer';
import { CartService } from './core/services/cart-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  constructor(private _settingsService: WebsiteSettingsService,private _cartService:CartService) {}
  ngOnInit(): void {
    this._settingsService.loadSettings();
    
    this._cartService.createCart().subscribe(res=>{console.log(res)
    });
    this._cartService.loadUserCart().subscribe();
    this._cartService.cartItemsCount$.subscribe(res=>
    console.log(res))
    
  }
  protected readonly title = signal('Store');
  
}
