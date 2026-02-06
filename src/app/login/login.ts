import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LR } from '../lr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  user = {
    email: '',
    password: ''
  };


  constructor(private auth: LR, private router: Router) {}

  
  onLogin() {
   
    if (!this.user.email || !this.user.password) {
      alert('Please fill in both email and password');
      return;
    }

   this.auth.login(this.user).subscribe({
      next: (res: any) => {
        console.log('Response:', res);
        if (res.status === 'success') {
          alert('Login successful!');
          this.router.navigate(['/home']);  
        } else {
          alert('Invalid email or password');
        }
      },
      error: (err: { message: string; }) => {
        alert('Error: ' + err.message);
        console.error('Login Error:', err);
      }
    });
  }
}
