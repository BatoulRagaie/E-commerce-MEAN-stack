import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order-service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [DatePipe,CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class Orders implements OnInit {
  orders: Order[] = [];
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
  constructor(private orderService: OrderService, private router: Router) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getUserOrders().subscribe(res => {
      this.orders = res.data;
    });
  }

  goToOrder(order: Order) {
    this.router.navigate([`/user/order/${order.orderNumber}`]);
  }

getActiveStatus(order: Order) {
  const activeStatuses = order.statusHistory.filter(s => s.isActive);
 
  return activeStatuses.length ? activeStatuses[0].status : '';
  
}

}
