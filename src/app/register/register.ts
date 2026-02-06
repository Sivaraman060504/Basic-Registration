import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LR } from '../lr';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  user = {
    name: '',
    email: '',
    password: '',
    confirmpassword: '',
    phonenumber: '',
    gender: '',
    address:'',
    city:'',
    pincode:'',
    country:''
  };
constructor (private auth: LR,private router:Router){}
    
    onRegister(){ 


      if(!this.user.name || !this.user.email  || !this.user.password || !this.user.confirmpassword  ||  !this.user.phonenumber ||  !this.user.gender ||  !this.user.address ||  !this.user.city ||  !this.user.pincode ||  !this.user.country){
        alert("fill the all data");
          return;
        
      }


       this.auth.register(this.user).subscribe({
        next:(res: any) =>{

        alert(res.message||"register succesfull");
        this.user ={name:'',email:'',password:'',confirmpassword:'',phonenumber:'',gender:'',address:'',city:'',pincode:'',country:''};
          this.router.navigate(['/login']);
          },
          error:(err) =>{
        alert('error:'+err.message)
          }
        });
    }
}
