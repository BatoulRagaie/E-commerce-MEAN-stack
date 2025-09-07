import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { FAQ, FAQResponse, FAQsResponse, newFAQ } from '../models/faq.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  constructor(private _http: HttpClient) { }
  API = environment.apiURL + '/faq';
  AdminAPI = this.API + '/admin';
  
  addFAQ(data:newFAQ ):Observable<FAQResponse> { 
    return this._http.post<FAQResponse>(this.AdminAPI + '/add', data);
  }
  getFAQs():Observable<FAQsResponse> {
    return this._http.get<FAQsResponse>(this.AdminAPI);
  }
  activateFAQ(faqId: string): Observable<FAQResponse>{
    return this._http.get<FAQResponse>(this.AdminAPI + `/activate/${faqId}`);
  }
  deactivateFAQ(faqId: string): Observable<FAQResponse>{
    return this._http.get<FAQResponse>(this.AdminAPI + `/deactivate/${faqId}`);
  }
  updateFAQ(faqId: string,data:FAQ): Observable<FAQResponse>{
    return this._http.put<FAQResponse>(this.AdminAPI + `/update/${faqId}`,data);
  }
  deleteFAQ(faqId: string): Observable<FAQResponse>{
    return this._http.delete<FAQResponse>(this.AdminAPI + `/delete/${faqId}`);
  }
  getActiveFAQs(): Observable<FAQsResponse>{
    return this._http.get<FAQsResponse>(this.API);
  }

  
}
