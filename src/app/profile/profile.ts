import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LR } from '../lr';

@Component({
  selector: 'app-profile',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit{

  profile = {
    name: '',
    email: '',
    phonenumber: '',
    gender: '',
    address: '',
    city: '',
    pincode: '',
    country: ''
  };

    message = '';

    constructor(private auth: LR, private route: ActivatedRoute) {}
    
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const email = params['email'];
      if (email) {
        this.loadProfile(email);
      }
    });
  }



  
  loadProfile(email: any) {
         this.auth.getProfile(email).subscribe({
      next: (res) => {
        if (res.message === 'User not found') {
          this.message = 'User not found';
        } else {
          this.profile = res;
            this.profile.email = email;
        }
      },
      error: (err) => {
        console.error('Error fetching profile', err);
        this.message = 'Error fetching profile';
      }
    });

  }
   updateProfile() {
    this.auth.updateProfile(this.profile).subscribe({
      next: (res) => {
        this.message = res.message;
      },
      error: (err) => {
        console.error('Error updating profile', err);
        this.message = 'Error updating profile';
      }
    });
  }

}
