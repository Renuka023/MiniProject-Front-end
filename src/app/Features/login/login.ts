
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Hotelservice } from '../hotelform/hotelservice';
import { ToastrService } from 'ngx-toastr';
import { Loginservice } from '../login-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private hotelser: Hotelservice,
    private toastr: ToastrService
  ) {}

  loginForm: FormGroup = new FormGroup({});

hotels = signal<any[]>([]);
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: [''],
      password: ['']
    });
  }
   openRegister() {
  this.router.navigate(['/registerform']);
}

  onSubmit() {

  const credential = {
    email: this.loginForm.value.email,
    password: this.loginForm.value.password
  };

  this.hotelser.loginHotel(credential).subscribe({

    next: (response: any) => {
    this.hotels.set(response);
      const token = response?.token;

      if (token) {
        sessionStorage.setItem('token', token);
        sessionStorage.setItem('name', response.name);
        sessionStorage.setItem('email', response.email);
      }

      this.toastr.success(
        'Login successful! Enjoy your stay.',
        'Welcome Back'
      );

      setTimeout(() => {
        this.router.navigate(['/hotellist']);
      }, 3000);
    },

    error: (error) => {
      this.toastr.error(
        'Invalid login details!',
        'Login Failed'
      );

      console.log('Login error:', error);
    }

  });

}

}

