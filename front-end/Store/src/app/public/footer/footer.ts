import { Component, OnInit } from '@angular/core';
import { WebsiteSettingsService } from '../../core/services/website-settings-service';
import { WebSiteSettings } from '../../core/models/website-settings.model';
import { environment } from '../../../environments/environment';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer implements OnInit{
settings: WebSiteSettings | null = null;
  uploadsURL = environment.uploadsURL;

  year = new Date().getFullYear();

  constructor(private _settings: WebsiteSettingsService) {}

  ngOnInit(): void {
    this._settings.settings$.subscribe(s => this.settings = s);
  }

  getLogoUrl(): string {
    return this.settings?.logoUrl ? `${this.uploadsURL}/${this.settings.logoUrl}` : '';
  }

  get email(): string {
    return (this.settings as any)?.companyEmail?.email || '';
  }

  getSocialIcon(name: string): string {
  switch (name.toLowerCase()) {
    case 'facebook': return 'fab fa-facebook-f';
    case 'twitter': return 'fab fa-x-twitter';
    case 'x': return 'fab fa-x-twitter';
    case 'instagram': return 'fab fa-instagram';
    case 'linkedin': return 'fab fa-linkedin-in';
    case 'youtube': return 'fab fa-youtube';
    case 'tiktok': return 'fab fa-tiktok';
    default: return 'fas fa-globe'; 
  }
}

}
