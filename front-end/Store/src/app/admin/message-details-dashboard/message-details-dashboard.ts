import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactMessage } from '../../core/models/contact.model';
import { ContactService } from '../../core/services/contact-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-message-details-dashboard',
  imports: [CommonModule,FormsModule],
  templateUrl: './message-details-dashboard.html',
  styleUrl: './message-details-dashboard.css'
})
export class MessageDetailsDashboard implements OnInit {

  messageId!: string;
  message!: ContactMessage;
  replyText: string = '';
  showReplyBox: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _contactService: ContactService
  ) { }

  ngOnInit(): void {
    this.messageId = this.route.snapshot.params['messageId'];
    this.loadMessage();
  }

  loadMessage() {
    this._contactService.getMessageDetails(this.messageId).subscribe(res => {
      this.message = res.data;
  
      if (!this.message.isRead) {
        this._contactService.markMessageAsRead(this.messageId).subscribe(() => {
          this.message.isRead = true;
        });
      }
    });
  }

  toggleReplyBox() {
    this.showReplyBox = !this.showReplyBox;
  }

  sendReply() {
    if (!this.replyText.trim()) return;
    this._contactService.reply(this.replyText, this.messageId).subscribe(res => {
      this.message.reply = res.data.reply;
      this.message.isReplied = true;
      this.replyText = '';
      this.showReplyBox = false;
    });
  }

  goBack() {
    this.router.navigate(['/admin/messages']);
  }

}
