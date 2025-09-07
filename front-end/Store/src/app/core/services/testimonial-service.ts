import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TestimonialBase, TestimonialResponse, TestimonialsResponse } from '../models/testimonial.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  constructor(private _http: HttpClient) { }
  
  API = environment.apiURL + '/testimonial';
  AdminAPI = this.API + '/admin';
  UserAPI = this.API + '/mytestimonial';

  addTestimonial(data:TestimonialBase):Observable<TestimonialResponse> {
    return this._http.post<TestimonialResponse>(this.UserAPI+'/add', data);
}
  getUserTestimonial(): Observable<TestimonialResponse>{
    return this._http.get<TestimonialResponse>(this.UserAPI );
  }
  updateUserTestimonial(data:TestimonialBase): Observable<TestimonialResponse>{
    return this._http.put<TestimonialResponse>(this.UserAPI +'/update',data);
  }
  softdeleteUserTestimonial(): Observable<TestimonialResponse>{
    return this._http.get<TestimonialResponse>(this.UserAPI+'/softDelete');
  }


  getAllTestimonials(status: string = 'all'): Observable<TestimonialsResponse> {
  return this._http.get<TestimonialsResponse>(this.AdminAPI + `/all?status=${status}`);
}

  getUnReadTestimonials(): Observable<TestimonialsResponse>{
    return this._http.get<TestimonialsResponse>(this.AdminAPI+'/unread' );
  }
  deleteTestimonial(testimonialId:string): Observable<TestimonialResponse>{
    return this._http.delete<TestimonialResponse>(this.AdminAPI+`/delete/${testimonialId}` );
  }
  markTestimonialAsApproved(testimonialId:string): Observable<TestimonialResponse>{
    return this._http.get<TestimonialResponse>(this.AdminAPI +`/approve/${testimonialId}`);
  }
  markTestimonialAsUnApproved(testimonialId:string): Observable<TestimonialResponse>{
    return this._http.get<TestimonialResponse>(this.AdminAPI +`/unapprove/${testimonialId}`);
  }
  markTestimonialAsRead(testimonialId:string): Observable<TestimonialResponse>{
    return this._http.get<TestimonialResponse>(this.AdminAPI +`/read/${testimonialId}`);
  }

  
getApprovedTestimonials(): Observable<TestimonialsResponse>{
    return this._http.get<TestimonialsResponse>(this.API +`/all`);
  }

}
