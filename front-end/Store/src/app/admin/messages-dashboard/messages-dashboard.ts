import { Component, OnInit } from '@angular/core';
import { ContactService } from '../../core/services/contact-service';
import { ContactMessage } from '../../core/models/contact.model';
import { PaginatedResult } from '../../core/models/pagination.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-messages-dashboard',
  imports: [CommonModule],
  templateUrl: './messages-dashboard.html',
  styleUrl: './messages-dashboard.css'
})
export class MessagesDashboard implements OnInit{

  messages: ContactMessage[] = [];
  pages!: PaginatedResult<ContactMessage>;
  currentPage = 1;
  pageSize = 10;

  constructor(
    private _contactService: ContactService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages(page: number = 1) {
    this._contactService.getAllMessages().subscribe(res => {
      this.pages = res;
      this.messages = res.result;
      this.currentPage = page;
    });
  }

  goToMessage(messageId: string) {
    this.router.navigate([`/admin/message/${messageId}`]);
  }

  markAsRead(message: ContactMessage) {
    if (!message.isRead) {
      this._contactService.markMessageAsRead(message._id).subscribe(() => {
        message.isRead = true;
      });
    }
  }

  
  nextPage() {
    if (this.currentPage < this.pages.totalPages) {
      this.loadMessages(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.loadMessages(this.currentPage - 1);
    }
  }
}
