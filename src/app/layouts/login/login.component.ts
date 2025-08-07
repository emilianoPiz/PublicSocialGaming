import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { MatButton } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatCard } from '@angular/material/card';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [MatCard, FormsModule, MatFormField, MatLabel, MatInput, MatButton],
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string | null = null;

  constructor(private userService: UserService, private router: Router) {}

  login() {
    this.userService
      .login({ email: this.email, password: this.password })
      .subscribe(
        () => {
          this.router.navigate(['/home']);
        },
        (error) => {
          this.errorMessage = 'Invalid email or password';
        }
      );
  }
}
