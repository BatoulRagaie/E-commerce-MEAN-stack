import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Order, OrderStatus } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginatedResult } from '../../core/models/pagination.model';

@Component({
  selector: 'app-orders-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './orders-dashboard.html',
  styleUrls: ['./orders-dashboard.css']
})
export class OrdersDashboard implements OnInit, OnDestroy {
  orders: Order[] = [];
  loading = false;
  error: string | null = null;

  page = 1;
  limit = 12;
  totalPages = 1;

  filters: any = {
    status: '',
    userEmail: '',
    userPhone: '',
    userName: '',
    orderNumber: '',
    fromDate: '',
    toDate: '',
    governorate: '',
    city: '',
    district: ''
  };

  statusOptions = [
    'pending',
    'preparing',
    'ready_for_shipping',
    'shipped',
    'delivered',
    'canceled_by_admin',
    'canceled_by_user',
    'rejected'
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


  showStatusModal = false;
  selectedOrderForStatus: Order | null = null;
  newStatus: string = '';
  statusReason: string = '';
  statusOccurredAt: Date = new Date();

 
  subs: Subscription[] = [];

  toastMessage: string | null = null;
  toastType: 'success' | 'error' | null = null;

  constructor(private _orderService: OrderService, private _router: Router) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  buildParams() {
    const p: any = {
      page: String(this.page),
      limit: String(this.limit)
    };

    Object.keys(this.filters).forEach(k => {
      const v = this.filters[k];
      if (v !== null && v !== undefined && String(v).trim() !== '') {
        p[k] = v;
      }
    });

    return p;
  }

  loadOrders() {
    this.loading = true;
    this.error = null;

    const params = this.buildParams();
    const sub = this._orderService.getOrders(params).subscribe({
      next: (res: PaginatedResult<Order>) => {
        this.orders = res.result || [];
        this.totalPages = res.totalPages || 1;
        this.page = res.page || this.page;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed loading orders';
        this.loading = false;
      }
    });
    this.subs.push(sub);
  }

  applyFilters() {
    this.page = 1;
    this.loadOrders();
  }

  clearFilters() {
    this.filters = {
      status: '',
      userEmail: '',
      userPhone: '',
      userName: '',
      orderNumber: '',
      fromDate: '',
      toDate: '',
      governorate: '',
      city: '',
      district: ''
    };
    this.applyFilters();
  }

  goToPage(p: number) {
    if (p < 1) return;
    this.page = p;
    this.loadOrders();
  }

  viewOrder(order: Order) {
    this._router.navigate([`/admin/order/${order.orderNumber}`]);
    this.markOrderSeen(order.orderNumber);
  }

  getAvailableStatuses(order: Order): string[] {
    const active = this.getActiveStatusKey(order);
    const index = this.statusOptions.indexOf(active);
    if (index === -1) return [];
    return this.statusOptions.slice(index + 1); 
  }

  openStatusModal(order: Order) {
    if (this.getActiveStatusKey(order) === 'canceled_by_user') {
      this.toast('This order was canceled by the user. You cannot change its status.', 'error');
      return;
    }

    this.selectedOrderForStatus = order;
    this.newStatus = '';
    this.statusReason = '';
    this.showStatusModal = true;
  }

  closeStatusModal() {
    this.selectedOrderForStatus = null;
    this.showStatusModal = false;
  }

  submitStatusChange() {
    if (!this.selectedOrderForStatus) return;

    const requiresReason = this.newStatus === 'canceled_by_admin' || this.newStatus === 'rejected';

    if (!this.newStatus) {
      this.toast('Please choose a status', 'error');
      return;
    }

    if (requiresReason && (!this.statusReason || this.statusReason.trim().length < 3)) {
      this.toast('Please provide a reason (min 3 chars)', 'error');
      return;
    }

    const occurredAtValue = this.statusOccurredAt || new Date();
    const payload: OrderStatus = {
      status: this.newStatus,
      reason: requiresReason ? this.statusReason.trim() : '',
      occurredAt: occurredAtValue
    };

    const sub = this._orderService.changeOrderStatus(
      String(this.selectedOrderForStatus.orderNumber),
      payload
    ).subscribe({
      next: (res) => {
        this.toast(res.message || 'Status updated', 'success');
        this.closeStatusModal();
        this.loadOrders();
      },
      error: (err) => {
        this.toast(err?.error?.message || 'Failed to update status', 'error');
      }
    });

    this.subs.push(sub);
  }

  getActiveStatus(order: Order) {
    const st = order.statusHistory?.find((s: OrderStatus) => s.isActive)?.status;
    return st ? this.stateLabels[st] || st : '—';
  }

  getActiveStatusKey(order: Order) {
    const st = order.statusHistory?.find((s: OrderStatus) => s.isActive)?.status;
    return st || '';
  }
  canChangeStatus(order: Order): boolean {
  const active = this.getActiveStatusKey(order);
  return active !== 'canceled_by_user' && active !== 'canceled_by_admin' && active !== 'delivered'&& active !== 'rejected';
}


  markOrderSeen(orderNumber: number | string) {
    const sub = this._orderService.markOrderAsSeen(String(orderNumber)).subscribe({
      next: () => {
        const o = this.orders.find(x => x.orderNumber === orderNumber);
        if (o) (o as any).isNew = false;
      },
      error: () => {}
    });
    this.subs.push(sub);
  }

  
  toast(msg: string, type: 'success' | 'error' = 'success') {
    this.toastMessage = msg;
    this.toastType = type;
    setTimeout(() => {
      this.toastMessage = null;
      this.toastType = null;
    }, 3000);
  }
}
