import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { ContactMessage, ContactMessageBase, MessageResponse, MessagesResponse } from '../models/contact.model';
import { PaginatedResult } from '../models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor(private _http: HttpClient) { }
  API = environment.apiURL + '/contact';
  UserAPI = this.API + '/user';
  AdminAPI = this.API + '/admin';

  sendMessage(data: ContactMessageBase): Observable<MessageResponse>{
    return this._http.post<MessageResponse>(this.API + '/send', data);
  }
  
  sendUserMessage(data: ContactMessageBase): Observable<MessageResponse>{
    return this._http.post<MessageResponse>(this.UserAPI + '/send', data);
  }
  getUserMessages():Observable<MessagesResponse>{
    return this._http.get<MessagesResponse>(this.UserAPI + '/mymessages');
  }
  getUserMessageDetails(messageId:string):Observable<MessageResponse>{
    return this._http.get<MessageResponse>(this.UserAPI + `/message/${messageId}`);
  }
  getUnreadReplies():Observable<MessagesResponse>{
    return this._http.get<MessagesResponse>(this.UserAPI + '/replies');
  }
  markReplyAsRead(messageId:string):Observable<MessageResponse>{
    return this._http.get<MessageResponse>(this.UserAPI + `/read/${messageId}`);
  }


  reply(data: string,messageId:string): Observable<MessageResponse>{
    return this._http.post<MessageResponse>(this.AdminAPI + `/reply/${messageId}`, data);
  }
  getAllMessages():Observable<PaginatedResult<ContactMessage>>{
    return this._http.get<PaginatedResult<ContactMessage>>(this.AdminAPI + '/all');
  }
  getMessageDetails(messageId:string):Observable<MessageResponse>{
    return this._http.get<MessageResponse>(this.AdminAPI + `/message/${messageId}`);
  }
  getUnreadMessages():Observable<MessagesResponse>{
    return this._http.get<MessagesResponse>(this.AdminAPI + '/unread');
  }
  markMessageAsRead(messageId:string):Observable<MessageResponse>{
    return this._http.get<MessageResponse>(this.AdminAPI + `/read/${messageId}`);
  }
  
}
