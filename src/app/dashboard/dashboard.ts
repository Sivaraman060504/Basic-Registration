import { Component, OnInit } from '@angular/core';
import { LR } from '../lr';
import { Chart } from 'chart.js/auto';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

   constructor(private service: LR) {}
  ngOnInit() {
    this.service.getDashboardData().subscribe({
      next: (data) => {
        this.createGenderChart(data.gender);
        this.createCountryChart(data.country);
      },
      error: (err) => {
        console.error('Error fetching dashboard data:', err);
      }
    });
  }

  createGenderChart(data: any){
    new Chart('genderChart', {
      type: 'pie',
      data: {
        labels: data.map((d: any) => d.gender),
        datasets: [{
          label: 'Users by Gender',
          data: data.map((d: any) => d.count),
          backgroundColor: ['blue', 'pink'],
        }]
      }
     
    });
  } 

  createCountryChart(data: any) {
    new Chart('countryChart', {
      type: 'bar',
      data: {
        labels: data.map((d: any) => d.country),
        datasets: [{
          label: 'Users by Country',
          data: data.map((d: any) => d.count),
          backgroundColor: ['blue', 'yellow', 'green'],
        }]
      }
    });
  }


}
