import { Component, importProvidersFrom, signal } from '@angular/core';
import { provideRouter, RouterOutlet } from '@angular/router';
import { routes } from './app.routes';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 title = 'register';
}

bootstrapApplication(App,{
  providers:[
    provideRouter(routes),
    importProvidersFrom(FormsModule,ReactiveFormsModule)
  ]
});
