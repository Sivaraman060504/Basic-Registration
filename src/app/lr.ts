import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LR {

  private baseUrl = 'http://localhost:8080/LoginRegisterJava';
  static login: any;

  constructor(private http: HttpClient){}


  register(user:any): Observable<any>{
    const fromData = new URLSearchParams();
    fromData.set('name',user.name);
    fromData.set('email',user.email);
    fromData.set('password',user.password);
    fromData.set('confirmpassword',user.confirmpassword);
    fromData.set('phonenumber',user.phonenumber);
    fromData.set('gender',user.gender);
    fromData.set('address',user.address);
    fromData.set('city',user.city);
    fromData.set('pincode',user.pincode);
    fromData.set('country',user.country);


    const headers = new HttpHeaders({
      'Content-type': 'application/x-www-form-urlencoded'
    });

    return this.http.post(`${this.baseUrl}/RegisterServlet`,fromData.toString(),{ headers});

  }


  login(user:any): Observable<any>{
    const fromData = new URLSearchParams();
    fromData.set('email',user.email);
    fromData.set('password',user.password);

    const headers = new HttpHeaders({
      'Content-type': 'application/x-www-form-urlencoded'
    });

    return this.http.post(`${this.baseUrl}/LoginServlet`,fromData.toString(),{ headers});

  }


  getProfile(email: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ProfileServlet?email=${email}`);
  }


  updateProfile(profile: any): Observable<any> {
    const formData = new URLSearchParams();
    formData.set('name', profile.name);
    formData.set('email', profile.email);
    formData.set('phonenumber', profile.phonenumber);
    formData.set('gender', profile.gender);
    formData.set('address', profile.address);
    formData.set('city', profile.city);
    formData.set('pincode', profile.pincode);
    formData.set('country', profile.country);

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    return this.http.post(`${this.baseUrl}/ProfileServlet`, formData.toString(), { headers });
  }
  

  getDashboardData(): Observable<any> {
  return this.http.get(`${this.baseUrl}/DashboardServlet`);
}

}
