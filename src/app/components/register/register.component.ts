import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, NgClass, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  username: string | undefined;
  password: string | undefined;
  confirm: string | undefined;
  message: string = 'Please choose a strong password';
  messageClass: string = 'alert alert-info';
  apiResponse: any;

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    // https://www.geeksforgeeks.org/javascript-program-to-validate-password-using-regular-expressions/
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

    // confirm password match
    if (this.password !== this.confirm) {
      this.message = 'Passwords do not match';
      this.messageClass = 'alert alert-danger';
      return;
    }
    else if (this.password != undefined && regex.test(this.password) === false) {
      this.message = 'Password must contain at least one lowercase letter, one uppercase letter, one digit, one special character, and be 8-15 characters long';
      this.messageClass = 'alert alert-danger';
      return;
    }

    // create new user json obj
    const user = {
      username: this.username,
      password: this.password
    };

    // call service, which calls API, wait for response
    return this.authService.register(user).subscribe({
      next: response => {
        this.apiResponse = response;
        this.message = 'Registration Successful';
        this.messageClass = 'alert alert-success';
        
        // Redirect to login page after a brief delay
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: err => {
        this.message = err.error?.message || 'Registration failed';
        this.messageClass = 'alert alert-danger';
      }
    });
  }
}