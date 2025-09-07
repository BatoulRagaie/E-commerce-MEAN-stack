import { Component, OnInit } from '@angular/core';
import { ContactMessage } from '../../core/models/contact.model';
import { Testimonial, TestimonialBase } from '../../core/models/testimonial.model';
import { ContactService } from '../../core/services/contact-service';
import { TestimonialService } from '../../core/services/testimonial-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-messages',
  imports: [CommonModule,FormsModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class Messages implements OnInit {

  
  userMessages: ContactMessage[] = [];
  showMessagesSection: boolean = true;

 
  userTestimonial?: Testimonial | null;
  showTestimonialSection: boolean = true;

  
  showTestimonialModal: boolean = false;
  editedTestimonial: TestimonialBase = {
    feedback: '',
    rating: 5
  };

  constructor(
    private contactService: ContactService,
    private testimonialService: TestimonialService
  ) { }

  ngOnInit(): void {
    this.loadUserMessages();
    this.loadUserTestimonial();
  }

 
  loadUserMessages() {
    this.contactService.getUserMessages().subscribe(res => {
      this.userMessages = res.data || [];
    });
  }

  
  loadUserTestimonial() {
    this.testimonialService.getUserTestimonial().subscribe(res => {
      this.userTestimonial = res.data || null;
      if (this.userTestimonial) {
        this.editedTestimonial = {
          feedback: this.userTestimonial.feedback,
          rating: this.userTestimonial.rating
        };
      }
    });
  }

  openTestimonialModal() {
    this.showTestimonialModal = true;
  }

  closeTestimonialModal() {
    this.showTestimonialModal = false;
  }

  saveTestimonial() {
    if (this.userTestimonial) {
      
      this.testimonialService.updateUserTestimonial(this.editedTestimonial).subscribe(res => {
        this.userTestimonial = res.data;
        this.closeTestimonialModal();
      });
    } else {
    
      this.testimonialService.addTestimonial(this.editedTestimonial).subscribe(res => {
        this.userTestimonial = res.data;
        this.closeTestimonialModal();
      });
    }
  }

  deleteTestimonial() {
    if (!this.userTestimonial) return;
    this.testimonialService.softdeleteUserTestimonial().subscribe(() => {
      this.userTestimonial = null;
    });
  }

}
