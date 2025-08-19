import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [],
  templateUrl: './logout.component.html'
})
export class LogoutComponent implements OnInit {

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // run automatically when component instantiated
    this.authService.logout().subscribe({
      next: response => {
        // clear global username
        this.authService.clearUsername();
        // redirect
        this.router.navigate(['/']); 
      },
      error: err => {
        // Even if there's an error, clear local data and redirect
        this.authService.clearUsername();
        this.router.navigate(['/']);
      }
    });
  }
}