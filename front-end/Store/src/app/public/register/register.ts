import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private _authService: AuthService, private _router: Router) {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).+$/)
        
      ]]
    });
  }

  onSubmit() {
  

    if (this.registerForm.invalid) return;
    const data = this.registerForm.value;
    this._authService.register(data).subscribe({
      next: (res) => {
    
        this._router.navigate(['/home']);
      },
      error: (err) => {
  
        if (err.error?.message === 'Email already exists') {
     
          this.registerForm.get('email')?.setErrors({ serverError: 'Email already exists' });
        } else {
      
          alert(err.error?.message || 'Something went wrong');
        }
    
    
      }
    });
    console.log(this.registerForm.value);
  }
}
