import { CurrencyPipe, CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Order, OrderStatus } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order-service';
import { ProductService } from '../../core/services/product-service';

@Component({
  selector: 'app-order-details-dashboard',
  imports: [CurrencyPipe,CommonModule,DatePipe,FormsModule],
  templateUrl: './order-details-dashboard.html',
  styleUrl: './order-details-dashboard.css'
})
export class OrderDetailsDashboard implements OnInit {
  orderNumber!: string;
  order!: Order;
  loading = true;
  error: string | null = null;
  activeStatus?: OrderStatus ;

   timelineStates = [
    'pending',
    'preparing',
    'ready_for_shipping',
    'shipped',
    'delivered'
  ];

  
  stateLabels: { [k: string]: string } = {
    pending: 'Pending',
    preparing: 'Preparing',
    ready_for_shipping: 'Ready for Shipping',
    shipped: 'Shipped',
    delivered: 'Delivered',
   canceled_by_user: 'Canceled by User',
  canceled_by_admin: 'Canceled by Admin',
  rejected: 'Rejected on Delivery',
    
  };


  statusMap: { [key: string]: OrderStatus } = {};

 
  cancelModalOpen = false;
  cancelReason = '';
  cancelSubmitting = false;

  toastMessage: string | null = null;
  toastType: 'success' | 'error' | null = null;

  constructor(
    private route: ActivatedRoute,
    private _productService:ProductService,
     private _orderService: OrderService,
    private _router:Router) {}

  ngOnInit(): void {
    this.orderNumber = this.route.snapshot.paramMap.get('orderNumber')!;
    this.loadOrder();
  }

  loadOrder() {
    this._orderService.getOrderDetails(this.orderNumber).subscribe({
      next: (res) => {
        this.order = res.data;
        this.activeStatus = res.data.statusHistory.find(s => s.isActive === true);
        this.loading = false;
        this.statusMap = res.data.statusHistory.reduce((map: any, s: OrderStatus) => {
          map[s.status] = s;
          return map;
        }, {});
      },
      error: (err) => {
        this.error = err.error.message || 'Failed to load order details';
        this.loading = false;
      }
    });
  }
  timelineIndex(statusKey: string): number {
    return this.timelineStates.indexOf(statusKey);
  }

  activeIndex(): number {
    if (!this.order || !this.order.statusHistory) return -1;

    const active = this.order.statusHistory.find((s: OrderStatus) => s.isActive);
    if (active) {
      const key = active.status;
      return this.timelineIndex(key);
    }


    let maxIndex = -1;
    for (const st of this.order.statusHistory) {
      const idx = this.timelineIndex(st.status);
      if (idx > maxIndex) maxIndex = idx;
    }
    return maxIndex;
  }

  
  timelineClass(stateKey: string): 'done' | 'current' | 'upcoming' {
    const idx = this.timelineIndex(stateKey);
    const active = this.activeIndex();
    if (idx < 0) return 'upcoming';
    if (active === -1) {
      return idx <= active ? 'done' : 'upcoming';
    }
    if (idx < active) return 'done';
    if (idx === active) return 'current';
    return 'upcoming';
  }
getActiveStatusLabel(): string {
    return this.activeStatus ? this.stateLabels[this.activeStatus.status] ?? this.activeStatus.status : 'Unknown';
  }


  
  toast(msg: string, type: 'success' | 'error' = 'success') {
    this.toastMessage = msg;
    this.toastType = type;
    setTimeout(() => {
      this.toastMessage = null;
      this.toastType = null;
    }, 3000);
  }
    getImage(img: string) {
    return this._productService.getImageUrl(img);
  }
}

