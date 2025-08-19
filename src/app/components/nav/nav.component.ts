import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './nav.component.html'
})
export class NavComponent implements OnInit {
  isLoggedIn: boolean = false;
  currentUser: string | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Check initial login state
    this.isLoggedIn = this.authService.isLoggedIn();
    this.currentUser = this.authService.getCurrentUsername();
    
    // Subscribe to changes in the username
    this.authService.username.subscribe(username => {
      this.isLoggedIn = !!username;
      this.currentUser = username;
    });
  }
}