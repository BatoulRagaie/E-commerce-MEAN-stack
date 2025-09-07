import { Component, OnInit, HostListener } from '@angular/core';
import { TestimonialService } from '../../core/services/testimonial-service';
import { Testimonial } from '../../core/models/testimonial.model';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-testimonials-dashboard',
  imports:[CommonModule,DatePipe],
  templateUrl: './testimonials-dashboard.html',
  styleUrls: ['./testimonials-dashboard.css']
})
export class TestimonialsDashboard implements OnInit {
  constructor(private _testimonialService: TestimonialService) {}

  testimonials: Testimonial[] = [];
  activeFilter: 'all' | 'unread' | 'approved' | 'unapproved' = 'unread';
  loading = false;

  ngOnInit(): void {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.loading = true;
    this._testimonialService.getAllTestimonials(this.activeFilter).subscribe(res => {
      this.testimonials = res.data? res.data :[];
      this.loading = false;
    });
  }

  changeFilter(filter: 'all' | 'unread' | 'approved' | 'unapproved') {
    this.activeFilter = filter;
    this.loadTestimonials();
  }

  approveToggle(t: Testimonial) {
    const request$ = t.isApproved
      ? this._testimonialService.markTestimonialAsUnApproved(t._id)
      : this._testimonialService.markTestimonialAsApproved(t._id);

    request$.subscribe(res => {
      t.isApproved = !t.isApproved; 
    });
  }

  delete(id: string) {
    this._testimonialService.deleteTestimonial(id).subscribe(() => {
      this.testimonials = this.testimonials.filter(t => t._id !== id);
    });
  }

  
  @HostListener('window:scroll', [])
  onScroll() {
    this.testimonials.forEach(t => {
      if (!t.isRead) {
        const el = document.getElementById(`testimonial-${t._id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            this._testimonialService.markTestimonialAsRead(t._id).subscribe(() => {
              t.isRead = true;
            });
          }
        }
      }
    });
  }
}
