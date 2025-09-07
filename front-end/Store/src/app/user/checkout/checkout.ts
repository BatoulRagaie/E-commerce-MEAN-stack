import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../core/services/order-service';
import { UserService } from '../../core/services/user-service';
import { CartService } from '../../core/services/cart-service';
import { Address, Phone } from '../../core/models/user.model';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product-service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule,FormsModule,CurrencyPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit{
cart: any[] = [];
  totalPrice: number = 0;
  totalQuantity: number = 0;
  issues: any = {};

  addresses: Address[] = [];
  phones: Phone[] = [];
  selectedAddress!: Address;
  selectedPhone!: Phone ;
  newAddress: Address = {
    _id:'',
    buildingNumber: '',
    flatNumber: '',
    street: '',
    city: '',
    governorate:''
  };
  newPhone: Phone = {
    _id: '',
    number:''
} ;
  notes: string = '';
  toastMessage: string | null = null;
  toastType: string | null = null;
  loading: boolean = false;

  constructor(private _orderService: OrderService, private _userService: UserService,private _cartService:CartService,private _productService:ProductService,private _router:Router) {}

  ngOnInit(): void {
    this.loadCheckout();
    this.loadUserProfile();
  }

  loadCheckout() {
    this._cartService.checkoutCart().subscribe({
      next: (res) => {
        this.cart = res.cart;
        this.totalPrice = res.totalPrice;
        this.totalQuantity = res.totalQuantity;
        this.issues = res.issues;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  loadUserProfile() {
    this._userService.showProfile().subscribe({
      next: (res) => {
        this.addresses = res.data.addresses || [];
        this.phones = res.data.phones || [];
      }
    });
  }

 
  placeOrder() {
  this.loading = true;

  let addressToUse: Address;
  let phoneToUse: Phone;


  if (this.addresses.length > 0 && this.selectedAddress) {
    addressToUse = this.selectedAddress;
  } else if (this.newAddress && this.newAddress.street) {
   
    this._userService.addAddress(this.newAddress).subscribe({
      next: (res) => {
        if(res.data.addresses)
        this.addresses=res.data.addresses; 
      },
      error: (err) => console.error(err)
    });
    addressToUse = this.newAddress;
  } else {
    alert('Please enter or select an address!');
    this.loading = false;
    return;
  }

  if (this.phones.length > 0 && this.selectedPhone) {
    phoneToUse = this.selectedPhone;
    console.log(this.selectedPhone.number)
  } else if (this.newPhone) {
    this._userService.addPhones(this.newPhone).subscribe({
      next: (res) => {
        if(res.data.phones)
        this.phones=res.data.phones;
      },
      error: (err) => console.error(err)
    });
    phoneToUse = this.newPhone;
  } else {
    alert('Please enter or select a phone!');
    this.loading = false;
    return;
  }

  this._orderService.placeOrder({
    address: addressToUse,
    phone: phoneToUse.number,
    notes: this.notes
  }).subscribe({
    next: (res) => {
      this.loading = false;
      this.toastType = 'success';
      this.toastMessage = res.message || 'Order placed successfully!';
      setTimeout(() => {
        this.toastMessage = null;
         this._router.navigate([`/user/order/${res.data?.orderNumber}`]);
      }, 2000);
    },
    error: (err) => {
      this.loading = false;
      this.toastType = 'error';
      this.toastMessage = err.error.message || 'Failed to place order';
      setTimeout(() => (this.toastMessage = null), 3000);
    }
  });
}

  getImage(img: string) {
    return this._productService.getImageUrl(img);
  }
}