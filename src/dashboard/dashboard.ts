import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './dashboard.html'
})
export class Dashboard {

  constructor(private router: Router) {}

  logout() {
    // ici on peut supprimer une session plus tard
    this.router.navigate(['/login']);
  }
}