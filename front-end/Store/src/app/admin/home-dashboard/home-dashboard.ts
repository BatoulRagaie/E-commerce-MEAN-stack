import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../core/services/order-service';
import { ContactService } from '../../core/services/contact-service';
import { TestimonialService } from '../../core/services/testimonial-service';
import { Order } from '../../core/models/order.model';
import { Testimonial } from '../../core/models/testimonial.model';
import { ContactMessage } from '../../core/models/contact.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-dashboard',
  imports: [CommonModule],
  templateUrl: './home-dashboard.html',
  styleUrl: './home-dashboard.css'
})
export class HomeDashboard implements OnInit{

  unseenOrders: Order[] = [];
  unseenCanceledOrders: Order[] = [];
  unseenTestimonials: Testimonial[] = [];
  unseenMessages: ContactMessage[] = [];

  sections = [
    { key: 'orders', label: 'New Orders', open: false },
    { key: 'canceledOrders', label: 'Canceled Orders', open: false },
    { key: 'messages', label: 'New Messages', open: false },
    { key: 'testimonials', label: 'New Testimonials', open: false }
  ];

  constructor(
    private _orderService: OrderService,
    private _contactService: ContactService,
    private _testimonialService: TestimonialService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadUnseenOrders();
    this.loadUnseenMessages();
    this.loadUnseenTestimonials();
  }

  loadUnseenOrders() {
    this._orderService.getUnseenOrders().subscribe(res => {
      this.unseenOrders = res.data;
    });
    this._orderService.getUnseenStatus().subscribe(res => {
      this.unseenCanceledOrders = res.data;
    });
  }

  loadUnseenTestimonials() {
    this._testimonialService.getUnReadTestimonials().subscribe(res => {
      this.unseenTestimonials = res.data || [];
    });
  }

  loadUnseenMessages() {
    this._contactService.getUnreadMessages().subscribe(res => {
      this.unseenMessages = res.data || [];
    });
  }

  toggleSection(sectionKey: string) {
    const section = this.sections.find(s => s.key === sectionKey);
    if (section) {
      section.open = !section.open;

      
      if (section.open) {
        this.markAsSeen(sectionKey);
      }
    }
  }

markAsSeen(sectionKey: string) {
  switch(sectionKey) {
    case 'orders':
      this.unseenOrders.forEach(o => {
        this._orderService.markOrderAsSeen(String(o.orderNumber)).subscribe(() => {
          o['isSeen'] = true;
        });
      });
      break;

    case 'canceledOrders':
      this.unseenCanceledOrders.forEach(o => {
        this._orderService.markStatusAsSeen(String(o.orderNumber)).subscribe(() => {
          o['isSeen'] = true;
        });
      });
      break;

    case 'messages':
      this.unseenMessages.forEach(m => {
        this._contactService.markMessageAsRead(m._id).subscribe(() => {
          m['isRead'] = true;
        });
      });
      break;

    case 'testimonials':
      this.unseenTestimonials.forEach(t => {
        this._testimonialService.markTestimonialAsRead(t._id).subscribe(() => {
          t['isRead'] = true;
        });
      });
      break;
  }
}


  goToPage(sectionKey: string) {
    switch(sectionKey) {
      case 'orders':
      case 'canceledOrders':
        this.router.navigate(['/admin/orders']);
        break;
      case 'messages':
        this.router.navigate(['/admin/messages']);
        break;
      case 'testimonials':
        this.router.navigate(['/admin/testimonials']);
        break;
    }
  }

  goToItemPage(item: any, sectionKey: string) {
  switch(sectionKey) {
    case 'orders':
      this.router.navigate([`/admin/order/${item.orderNumber}`]);
      break;
    case 'canceledOrders':
      this.router.navigate([`/admin/order/${item.orderNumber}`]);
      break;
    case 'messages':
      this.router.navigate([`/admin/message/${item._id}`]);
      break;
    case 'testimonials':
      this.router.navigate([`/admin/testimonial/${item._id}`]);
      break;
  }
}


  getCount(sectionKey: string): number {
    switch(sectionKey) {
      case 'orders': return this.unseenOrders.length;
      case 'canceledOrders': return this.unseenCanceledOrders.length;
      case 'messages': return this.unseenMessages.length;
      case 'testimonials': return this.unseenTestimonials.length;
      default: return 0;
    }
  }

  getItems(sectionKey: string): any[] {
  switch(sectionKey) {
    case 'orders': return this.unseenOrders;
    case 'canceledOrders':  return this.unseenCanceledOrders.filter(o =>
        o.statusHistory.some(sh => sh.isActive && sh.status === 'canceled_by_user')
      );
    case 'messages': return this.unseenMessages;
    case 'testimonials': return this.unseenTestimonials;
    default: return [];
  }
}

getItemLabel(item: any, sectionKey: string): string {
  switch(sectionKey) {
    case 'orders': return `#${item.orderNumber} — ${item.user?.firstName || ''} ${item.user?.lastName || ''}`;
    case 'canceledOrders': return `#${item.orderNumber} — ${item.user?.firstName || ''} ${item.user?.lastName || ''}`;
    case 'messages': return `${item.name} — ${item.email || item.phone}`;
    case 'testimonials': return `${item.userName} — ${item.title || ''}`;
    default: return '';
  }
}

}