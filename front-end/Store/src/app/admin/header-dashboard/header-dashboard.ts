import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-header-dashboard',
  imports: [RouterLink,CommonModule],
  templateUrl: './header-dashboard.html',
  styleUrl: './header-dashboard.css'
})
export class HeaderDashboard {
  
 navLinks: NavLink[] = [
    { label: 'Dashboard', path: '/admin/Dashboard' },
    { label: 'Products', path: '/admin/products' },
    { label: 'Orders', path: '/admin/orders' },
    { label: 'FAQ', path: '/admin/faq' },
    { label: 'Messages', path: '/admin/messages' },
    { label: 'Testimonials', path: '/admin/testimonials' },
    { label: 'Settings', path: '/admin/settings' }
  ];

  constructor(public router: Router) {}

  isActive(link: NavLink): boolean {
    return this.router.url.startsWith(link.path);
  }
}
