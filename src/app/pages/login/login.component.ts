import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  login() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;

      const users = JSON.parse(localStorage.getItem('users') || '[]');

      const userExists = users.find((user: any) => user.email === email && user.password === password);

      if (userExists) {
        alert('Logged In Successfully');
        this.router.navigate(['/home']);
      } else {
        alert('Invalid email or password');
      }

    } else {
      alert('Please enter valid email and password.');
    }
  }
}
