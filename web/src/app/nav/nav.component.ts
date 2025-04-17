import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-nav',
    templateUrl: './nav.component.html',
    styleUrls: ['./nav.component.css'],
    standalone: false
})
export class NavComponent {
  constructor(private router: Router) {}

  logout(): void {
    // Clear user session or token (example: remove from localStorage)
    localStorage.removeItem('authToken'); // Replace 'authToken' with your actual key

    // Redirect to the login page
    this.router.navigate(['/login']);
  }
  name:any= 'Vidhyasagar, G';

  @Output() languageChanged = new EventEmitter<string>();

  changeLanguage(language: string): void {
    this.languageChanged.emit(language); 
    
}}