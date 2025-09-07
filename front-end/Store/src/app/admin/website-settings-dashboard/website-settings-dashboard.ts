import { Component, OnInit } from '@angular/core';
import { WebsiteSettingsService } from '../../core/services/website-settings-service';
import { SocialLink, WebSiteSettings } from '../../core/models/website-settings.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-website-settings-dashboard',
  imports:[FormsModule,CommonModule],
  templateUrl: './website-settings-dashboard.html',
  styleUrls: ['./website-settings-dashboard.css']
})
export class WebsiteSettingsDashboard implements OnInit {

  constructor(private _settingsService: WebsiteSettingsService) { }

  settings: WebSiteSettings | null = null;
  newSettings!: WebSiteSettings;
  newSocialLink!: SocialLink;
  showModal = false;
  errorMessage = '';
  logoFile: File | null = null;
  coverFile: File | null = null;

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings() {
    this._settingsService.settings$.subscribe(res => {
      this.settings = res;
    });
  }

  addSocialLink() {
    this._settingsService.addSocialLink(this.newSocialLink).subscribe();
  }

  deleteSocialLink(id: string) {
    this._settingsService.deleteSocialLink(id).subscribe();
  }


  closeModal() {
    this.showModal = false;
    this.errorMessage = '';
  }

  onFileChange(event: any, type: 'logo' | 'cover') {
    const file = event.target.files[0];
    if (!file) return;
    if (type === 'logo') this.logoFile = file;
    if (type === 'cover') this.coverFile = file;
  }

  saveSettings() {
    const formData = new FormData();
    formData.append('siteName', this.newSettings.siteName);
    formData.append('companyEmail[email]', this.newSettings.companyEmail.email);
    formData.append('companyEmail[password]', this.newSettings.companyEmail.password);
    formData.append('companyEmail[service]', this.newSettings.companyEmail.service);
    formData.append('phone', this.newSettings.phone || '');
    formData.append('address', this.newSettings.address || '');
    formData.append('aboutUs', this.newSettings.aboutUs || '');
    formData.append('socialLinks', JSON.stringify(this.newSettings.socialLinks));
    
    if (this.logoFile) formData.append('logo', this.logoFile);
    if (this.coverFile) formData.append('cover', this.coverFile);

    const request$ = this.settings
      ? this._settingsService.updateSettings(formData)
      : this._settingsService.addSettings(formData);

    request$.subscribe({
      next: (res) => {
        this.settings = res.data;
        this.closeModal();
      },
      error: (err) => this.errorMessage = err.error?.message || 'Operation failed'
    });
  }

  getImage(img: string) {
    return    environment.uploadsURL+img;
  }

  openEditModal() {
  this.newSettings = { ...this.settings! };
  this.newSocialLink = { _id:'' ,name: '', url: '' };  
  this.logoFile = null;
  this.coverFile = null;
  this.showModal = true;
}

openAddModal() {
  this.newSettings = {
    siteName: '',
    companyEmail: { email: '', password: '', service: '' },
    phone: '',
    address: '',
    logoUrl: '',
    coverUrl: '',
    aboutUs: '',
    socialLinks: []
  };
  this.newSocialLink = {_id:'' , name: '', url: '' };
  this.logoFile = null;
  this.coverFile = null;
  this.showModal = true;
}

addSocialLinkToForm() {
  if (this.newSocialLink.name && this.newSocialLink.url) {
    this.newSettings.socialLinks.push({ ...this.newSocialLink });
    this.newSocialLink = { _id:'' ,name: '', url: '' }; 
  }
}

removeSocialLink(index: number) {
  this.newSettings.socialLinks.splice(index, 1);
}

}
