import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../core/services/order-service';
import { Order, OrderStatus } from '../../core/models/order.model';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ProductService } from '../../core/services/product-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order-details',
  imports: [CurrencyPipe,CommonModule,DatePipe,FormsModule],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css'
})
export class OrderDetails implements OnInit {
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
    this._orderService.getUserOrderDetails(this.orderNumber).subscribe({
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

  
  canCancel(): boolean {
    const s = this.activeStatus?.status;
    return s === 'pending' || s === 'preparing' || s === 'ready_for_shipping';
  }

  openCancelModal() {
    this.cancelReason = '';
    this.cancelModalOpen = true;
  }

  closeCancelModal() {
    if (!this.cancelSubmitting) {
      this.cancelModalOpen = false;
      this.cancelReason = '';
    }
  }

  confirmCancel() {
    if (!this.cancelReason || this.cancelReason.trim().length < 3) {
      this.toast('Please provide a reason (min 3 characters)', 'error');
      return;
    }
    if (!this.order?.orderNumber) {
      this.toast('Order not available', 'error');
      return;
    }

    this.cancelSubmitting = true;
    this._orderService.cancelOrder(this.order.orderNumber.toString(), this.cancelReason ).subscribe({
      next: (res) => {
       
        this.loadOrder();
        this.cancelSubmitting = false;
        this.cancelModalOpen = false;
        this.toast(res.message || 'Order cancelled', 'success');
      },
      error: (err) => {
        this.cancelSubmitting = false;
        this.toast(err?.error?.message || 'Failed to cancel order', 'error');
      }
    });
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
