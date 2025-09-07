import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
 loginForm!: FormGroup;

  constructor(private fb: FormBuilder, private _authService: AuthService) {}
  errorMessage: string='';
  replaceCart = localStorage.getItem('replaceCart') === 'true';

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;
    const data = this.loginForm.value;
    this._authService.login(data,this.replaceCart).subscribe({
      next: (res) => {
      },
      error: (err) => {
        if (err.status === 401 || err.status === 400) {
     
        this.errorMessage = "The email or password is incorrect";
      } else {
  this.errorMessage = "An unexpected error occurred, please try again";
      }
      }
    });
  }
}
