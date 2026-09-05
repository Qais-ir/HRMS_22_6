import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
// Decorator
@Component({
  selector: 'app-root',
  // componet, directives, module, pipe
  imports: [ RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class App {
  constructor(private _router: Router){

  }

  showNavBar(){
    return this._router.url !== '/login'; 
  }

  signOut(){
    localStorage.clear();
    this._router.navigate(['/login'])
  }
}
