import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Address, Phone, User, UserResponse } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private _http: HttpClient) { }
  API = environment.apiURL + '/user/profile';

  showProfile(): Observable<UserResponse> {
    return this._http.get<UserResponse>(this.API);
  }

  updateUserName(data:{ firstName:string, lastName:string }) : Observable<UserResponse>{
    return this._http.put<UserResponse>(this.API + '/name', data);
  }
  updatePassword(data:{ oldPassword:string, newPassword:string }): Observable<UserResponse> {
    return this._http.put<UserResponse>(this.API + '/password', data);
  }
  updatePhone(data: Phone,phoneId:string) : Observable<UserResponse>{
    return this._http.put<UserResponse>(this.API + `/phone/${phoneId}`, data);
  }
  updateAddress(data: Address,addressId:string): Observable<UserResponse> {
    return this._http.put<UserResponse>(this.API + `/address/${addressId}`, data);
  }
  deletePhones(phoneId:string) : Observable<UserResponse>{
    return this._http.delete<UserResponse>(this.API + `/phone/${phoneId}`);
  }
  deleteAddress(addressId:string): Observable<UserResponse> {
    return this._http.delete<UserResponse>(this.API + `/address/${addressId}`);
  }
  addPhones(data: Phone) : Observable<UserResponse>{
    return this._http.post<UserResponse>(this.API + `/phone/add`, data);
  }
  addAddress(data: Address): Observable<UserResponse> {
    return this._http.post<UserResponse>(this.API + `/address/add`, data);
  }
}
