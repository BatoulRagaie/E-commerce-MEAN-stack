import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { SettingsResponse, SocialLink, WebSiteSettings } from '../models/website-settings.model';

@Injectable({
  providedIn: 'root'
})
export class WebsiteSettingsService {
  constructor(private _http: HttpClient) { }
  API = environment.apiURL + '/settings';
  AdminAPI = this.API + '/admin';

  private settingsSubject = new BehaviorSubject<WebSiteSettings | null>(null); 
  settings$ = this.settingsSubject.asObservable();
  
  loadSettings(): void {
    this._http.get<SettingsResponse>(this.API).subscribe(
      {
        next: (res) => this.settingsSubject.next(res.data),
        error: (res) => {
          this.settingsSubject.next(null) 
          console.log(res);
          
        }

      });
  }


  addSettings(data:FormData): Observable<SettingsResponse> {
    return this._http.post<SettingsResponse>(this.AdminAPI + '/add', data).pipe(
      tap({
        next: res => this.settingsSubject.next(res.data)
      })
    )
  }
  updateSettings(data: FormData): Observable<SettingsResponse> {
    return this._http.put<SettingsResponse>(this.AdminAPI + '/update', data).pipe(
      tap({
        next: res => this.settingsSubject.next(res.data)
      })
    )
  }
  deleteSocialLink(socialLinkId: string): Observable<SettingsResponse> {
    return this._http.delete<SettingsResponse>(this.AdminAPI + `/socialLink/delete/:${socialLinkId}`).pipe(
      tap({
        next: res => this.settingsSubject.next(res.data)
      }))
  }
  addSocialLink(data: SocialLink): Observable<SettingsResponse> {
    return this._http.post<SettingsResponse>(this.AdminAPI +'/socialLink/add', data).pipe(
      tap({
        next: res => this.settingsSubject.next(res.data)
      }))

  }

}
