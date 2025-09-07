import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/services/auth-service';
import { ContactService } from '../../core/services/contact-service';
import { ContactMessageBase } from '../../core/models/contact.model';
import { WebsiteSettingsService } from '../../core/services/website-settings-service';
import { WebSiteSettings } from '../../core/models/website-settings.model';

@Component({
  selector: 'app-contact-us',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css'
})
export class ContactUs {
  form!: FormGroup;
  isLoggedIn = false;
  submitting = false;
  submitSuccess = false;
  submitError = '';
  categories = ['Inquiry', 'Complaint', 'Other'];
  message!: ContactMessageBase;
  settings: WebSiteSettings|null=null;
 
  dropdownOpen = false;
  selectedCategory = 'Inquiry';

  private userSub?: Subscription;

  constructor(
    private fb: FormBuilder,
    private _contactService: ContactService,
    private _authService: AuthService,
    private _settingsService:WebsiteSettingsService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadSettings();

  }

  loadSettings() {
    this._settingsService.settings$.subscribe({
      next: (res) => {
        this.settings = res;
     }
    })
  }

  ngOnDestroy(): void {
    this.userSub?.unsubscribe();
  }

  get f() { return this.form.controls; }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  selectCategory(option: string): void {
    this.selectedCategory = option;
    this.form.get('category')?.setValue(option);
    this.dropdownOpen = false;
  }

  onSubmit(): void {
    this.submitSuccess = false;
    this.submitError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;

    this.message = {
      category: this.f['category'].value,
      message: this.f['message'].value
    };

    if (this.isLoggedIn) {
      this._contactService.sendUserMessage(this.message).subscribe({
        next: () => {
          this.submitting = false;
          this.submitSuccess = true;
          this.form.patchValue({ message: '' });
        },
        error: (err) => {
          this.submitting = false;
          this.submitError = err?.error?.message || 'Something went wrong. Please try again.';
        }
      });
    } else {
      this.message = {
        ...this.message,
        name: this.f['name'].value,
        email: this.f['email'].value
      };

      this._contactService.sendMessage( this.message).subscribe({
        next: () => {
          this.submitting = false;
          this.submitSuccess = true;
          this.form.reset({ category: 'Inquiry' });
          this.selectedCategory = 'Inquiry';
        },
        error: (err) => {
          this.submitting = false;
          this.submitError = err?.error?.message || 'Something went wrong. Please try again.';
        }
      });
    }
  }

  initForm() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/)
      ]],
      category: [this.selectedCategory, [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });

    
    this.userSub = this._authService.currentUser$.subscribe((user) => {
      this.isLoggedIn = !!user;

      if (this.isLoggedIn) {
        this.form.get('name')?.clearValidators();
        this.form.get('name')?.updateValueAndValidity();
        this.form.get('email')?.clearValidators();
        this.form.get('email')?.updateValueAndValidity();
      } else {
        this.form.get('name')?.setValidators([Validators.required, Validators.minLength(2)]);
        this.form.get('name')?.updateValueAndValidity();
        this.form.get('email')?.setValidators([
          Validators.required,
          Validators.email,
          Validators.pattern(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/)
        ]);
        this.form.get('email')?.updateValueAndValidity();
      }
    });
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
